import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Param,
  ParseIntPipe,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { AdminApiKeyGuard } from 'src/common/guards/admin-api-key.guard';
import { UpdateProductImageDto } from './dto/update-product-image.dto';
import { UploadProductImageDto } from './dto/upload-product-image.dto';
import { MediaService } from './media.service';

const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
]);

@UseGuards(AdminApiKeyGuard)
@Controller('media')
export class MediaController {
  constructor(private readonly mediaService: MediaService) {}

  @Post('products/:productId/upload')
  @UseInterceptors(
    FileInterceptor('file', {
      limits: { fileSize: 5 * 1024 * 1024 },
      fileFilter: (_req, file, callback) => {
        if (!ALLOWED_IMAGE_MIME_TYPES.has(file.mimetype)) {
          callback(
            new BadRequestException(
              'Solo se permiten imágenes JPG, PNG o WEBP',
            ),
            false,
          );
          return;
        }
        callback(null, true);
      },
    }),
  )
  uploadProductImage(
    @Param('productId', ParseUUIDPipe) productId: string,
    @UploadedFile() file: Express.Multer.File,
    @Body() dto: UploadProductImageDto,
  ) {
    if (!file) {
      throw new BadRequestException('Debes adjuntar un archivo de imagen');
    }
    return this.mediaService.uploadProductImage(productId, file, dto);
  }

  @Patch('products/:productId/images/:imageId')
  updateProductImage(
    @Param('productId', ParseUUIDPipe) productId: string,
    @Param('imageId', ParseUUIDPipe) imageId: string,
    @Body() dto: UpdateProductImageDto,
  ) {
    return this.mediaService.updateProductImage(productId, imageId, dto);
  }

  @Delete('products/:productId/images/:imageId')
  deleteProductImage(
    @Param('productId', ParseUUIDPipe) productId: string,
    @Param('imageId', ParseUUIDPipe) imageId: string,
  ) {
    return this.mediaService.deleteProductImage(productId, imageId);
  }

  @Post('migrate-legacy')
  migrateLegacyImages(
    @Query('limit', new ParseIntPipe({ optional: true })) limit?: number,
  ) {
    return this.mediaService.migrateLegacyImages(limit ?? 100);
  }
}