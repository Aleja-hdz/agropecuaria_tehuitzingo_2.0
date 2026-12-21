import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import ImageKit, { toFile } from '@imagekit/nodejs';
import { Prisma } from '../../../generated/prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { UpdateProductImageDto } from './dto/update-product-image.dto';
import { UploadProductImageDto } from './dto/upload-product-image.dto';
import type { Multer } from 'multer';

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
]);

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

@Injectable()
export class MediaService {
  private readonly imagekit: ImageKit;
  private readonly folder = '/agropecuaria-tehuitzingo/products';

  constructor(private readonly prisma: PrismaService) {
    const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
    if (!privateKey) {
      throw new Error('Falta IMAGEKIT_PRIVATE_KEY en las variables de entorno.');
    }
    this.imagekit = new ImageKit({ privateKey });
  }

  private validateFile(file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('Debes adjuntar un archivo en el campo "file".');
    }
    if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
      throw new BadRequestException(
        `Formato no permitido (${file.mimetype}). Usa JPEG, PNG o WEBP.`,
      );
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      throw new BadRequestException(
        'La imagen supera el límite máximo permitido de 5 MB.',
      );
    }
  }

  private inferFormat(
    responseFormat: string | undefined,
    mimeOrName: string,
  ): string {
    if (responseFormat?.trim()) return responseFormat.trim().toLowerCase();
    const lower = mimeOrName.toLowerCase();
    if (lower.includes('png')) return 'png';
    if (lower.includes('webp')) return 'webp';
    return 'jpg';
  }

  private async uploadBufferAndLinkProduct(
    productId: string,
    buffer: Buffer,
    fileName: string,
    mimeType: string,
    options: { isPrimary?: boolean; sortOrder?: number },
  ) {
    const product = await this.prisma.product.findUnique({
      where: { id: productId },
      include: { productImages: true },
    });

    if (!product) {
      throw new NotFoundException(`Producto con id "${productId}" no encontrado.`);
    }

    const shouldBePrimary =
      options.isPrimary !== undefined
        ? options.isPrimary
        : product.productImages.length === 0;

    const sortOrder = options.sortOrder ?? product.productImages.length;

    const fileForUpload = await toFile(buffer, fileName);
    const uploaded = await this.imagekit.files.upload({
      file: fileForUpload,
      fileName,
      folder: this.folder,
      useUniqueFileName: true,
    });

    if (!uploaded.fileId || !uploaded.url) {
      throw new BadRequestException(
        'ImageKit no devolvió fileId o url al subir la imagen.',
      );
    }

    const publicId = uploaded.fileId;
    const url = uploaded.url;
    const format = this.inferFormat(uploaded.fileType, mimeType || fileName);

    return this.prisma.$transaction(async (tx) => {
      if (shouldBePrimary) {
        await tx.productImage.updateMany({
          where: { productId },
          data: { isPrimary: false },
        });
      }

      const imageRecord = await tx.image.create({
        data: {
          provider: 'imagekit',
          publicId,
          url,
          format,
          width: uploaded.width ?? 0,
          height: uploaded.height ?? 0,
        },
      });

      const relation = await tx.productImage.create({
        data: {
          productId,
          imageId: imageRecord.id,
          isPrimary: shouldBePrimary,
          sortOrder,
        },
        include: {
          image: true,
        },
      });

      return {
        ...relation.image,
        isPrimary: relation.isPrimary,
        sortOrder: relation.sortOrder,
      };
    });
  }

  async uploadProductImage(
    productId: string,
    file: Express.Multer.File,
    dto: UploadProductImageDto,
  ) {
    this.validateFile(file);
    return this.uploadBufferAndLinkProduct(
      productId,
      file.buffer,
      file.originalname,
      file.mimetype,
      {
        isPrimary: dto.isPrimary,
        sortOrder: dto.sortOrder,
      },
    );
  }

  async updateProductImage(
    productId: string,
    imageId: string,
    dto: UpdateProductImageDto,
  ) {
    const existing = await this.prisma.productImage.findUnique({
      where: {
        productId_imageId: { productId, imageId },
      },
      include: { image: true },
    });

    if (!existing) {
      throw new NotFoundException(
        'La relación entre el producto y la imagen no existe.',
      );
    }

    const updated = await this.prisma.$transaction(async (tx) => {
      if (dto.isPrimary === true) {
        await tx.productImage.updateMany({
          where: { productId },
          data: { isPrimary: false },
        });
      }

      return tx.productImage.update({
        where: {
          productId_imageId: { productId, imageId },
        },
        data: {
          ...(dto.isPrimary !== undefined ? { isPrimary: dto.isPrimary } : {}),
          ...(dto.sortOrder !== undefined ? { sortOrder: dto.sortOrder } : {}),
        },
        include: { image: true },
      });
    });

    return {
      ...updated.image,
      isPrimary: updated.isPrimary,
      sortOrder: updated.sortOrder,
    };
  }

  async deleteProductImage(productId: string, imageId: string) {
    const existing = await this.prisma.productImage.findUnique({
      where: {
        productId_imageId: { productId, imageId },
      },
      include: { image: true },
    });

    if (!existing) {
      throw new NotFoundException(
        'La relación entre el producto y la imagen no existe.',
      );
    }

    await this.prisma.$transaction(async (tx) => {
      await tx.productImage.delete({
        where: {
          productId_imageId: { productId, imageId },
        },
      });

      const remainingLinks = await tx.productImage.count({
        where: { imageId },
      });

      if (remainingLinks === 0) {
        await tx.image.delete({
          where: { id: imageId },
        });
      }
    });

    const stillReferenced = await this.prisma.image.findUnique({
      where: { id: imageId },
    });

    if (!stillReferenced && existing.image.provider === 'imagekit') {
      try {
        await this.imagekit.files.delete(existing.image.publicId);
      } catch {
        // Si ya fue eliminado en ImageKit, no interrumpimos la respuesta
      }
    }

    return { deleted: true, productId, imageId };
  }

  async migrateLegacyImages(limit = 100) {
    const products = await this.prisma.product.findMany({
      where: {
        productImages: { none: {} },
        NOT: { attributes: { equals: Prisma.DbNull } },
      },
      take: limit,
      orderBy: { createdAt: 'asc' },
    });

    let migrated = 0;
    let skipped = 0;
    const errors: Array<{ sku: string; name: string; reason: string }> = [];

    for (const product of products) {
      const attrs =
        product.attributes && typeof product.attributes === 'object'
          ? (product.attributes as Record<string, unknown>)
          : null;
      const legacyUrl =
        typeof attrs?.url_imagen_anterior === 'string'
          ? attrs.url_imagen_anterior.trim()
          : '';

      if (!legacyUrl) {
        skipped += 1;
        continue;
      }

      try {
        const response = await fetch(legacyUrl);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status} al descargar imagen anterior`);
        }

        const contentType =
          response.headers.get('content-type') || 'image/jpeg';
        const arrayBuffer = await response.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        if (buffer.byteLength === 0) {
          throw new Error('Archivo descargado vacío');
        }

        const urlPath = new URL(legacyUrl).pathname;
        const rawName = urlPath.split('/').pop() || `${product.slug}.jpg`;

        await this.uploadBufferAndLinkProduct(
          product.id,
          buffer,
          rawName,
          contentType,
          { isPrimary: true, sortOrder: 0 },
        );

        migrated += 1;
      } catch (err) {
        errors.push({
          sku: product.sku,
          name: product.name,
          reason: (err as Error).message,
        });
      }
    }

    return {
      processed: products.length,
      migrated,
      skipped,
      failed: errors.length,
      errors,
    };
  }
}