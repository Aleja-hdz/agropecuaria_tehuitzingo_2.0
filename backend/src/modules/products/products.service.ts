import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '../../../generated/prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { GetProductsDto } from './dto/get-products.dto';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  private readonly productInclude = {
    category: true,
    brand: true,
    productSpecies: {
      include: {
        species: true,
      },
    },
    productImages: {
      include: {
        image: true,
      },
      orderBy: [{ isPrimary: 'desc' as const }, { sortOrder: 'asc' as const }],
    },
  };

  private normalizeText(text: string): string {
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  private buildSearchVariants(rawTerm: string): string[] {
    const clean = rawTerm.trim();
    const norm = this.normalizeText(clean);
    const variants = new Set<string>([clean, norm]);

    const words = norm.split(/\s+/).filter(Boolean);
    for (const word of words) {
      variants.add(word);

      if (word.endsWith('es') && word.length > 4) {
        variants.add(word.slice(0, -2));
        variants.add(word.slice(0, -1));
      } else if (word.endsWith('s') && word.length > 3) {
        variants.add(word.slice(0, -1));
      } else if (word.length >= 3) {
        variants.add(`${word}s`);
        variants.add(`${word}es`);
      }
    }

    return Array.from(variants).filter((v) => v.length >= 2);
  }

  async findAll(query: GetProductsDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 12;
    const skip = (page - 1) * limit;

    const where: Prisma.ProductWhereInput = {
      isActive: true,
      isPublished: true,
    };

    if (query.search?.trim()) {
      const variants = this.buildSearchVariants(query.search.trim());
      where.OR = variants.flatMap((v) => [
        { name: { contains: v, mode: 'insensitive' as const } },
        { sku: { contains: v, mode: 'insensitive' as const } },
        { description: { contains: v, mode: 'insensitive' as const } },
      ]);
    }

    if (query.category?.trim()) {
      const categorySlug = query.category.trim();
      where.category = {
        OR: [{ slug: categorySlug }, { parent: { slug: categorySlug } }],
      };
    }

    if (query.brand?.trim()) {
      where.brand = {
        slug: query.brand.trim(),
      };
    }

    if (query.species?.trim()) {
      const rawSpecies = this.normalizeText(query.species.trim());
      const speciesSlugs =
        rawSpecies === 'cunicos' || rawSpecies === 'cunicolas'
          ? ['cunicos', 'cunicolas']
          : [query.species.trim()];

      where.productSpecies = {
        some: {
          species: {
            slug: { in: speciesSlugs },
          },
        },
      };
    }

    const orderByMap: Record<string, Prisma.ProductOrderByWithRelationInput[]> = {
      newest: [{ createdAt: 'desc' }, { name: 'asc' }],
      name_asc: [{ name: 'asc' }],
      name_desc: [{ name: 'desc' }],
    };
    const orderBy = orderByMap[query.sort ?? 'newest'];

    const [total, items] = await Promise.all([
      this.prisma.product.count({ where }),
      this.prisma.product.findMany({
        where,
        skip,
        take: limit,
        include: this.productInclude,
        orderBy,
      }),
    ]);

    const data = items.map((product) => ({
      ...product,
      species: product.productSpecies.map((item) => item.species),
      images: product.productImages.map((item) => ({
        ...item.image,
        isPrimary: item.isPrimary,
        sortOrder: item.sortOrder,
      })),
    }));

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit) || 1,
      },
    };
  }

  async findBySlug(slug: string) {
    const product = await this.prisma.product.findFirst({
      where: {
        slug,
        isActive: true,
        isPublished: true,
      },
      include: this.productInclude,
    });

    if (!product) {
      throw new NotFoundException(`Producto con slug "${slug}" no encontrado`);
    }

    return {
      ...product,
      species: product.productSpecies.map((item) => item.species),
      images: product.productImages.map((item) => ({
        ...item.image,
        isPrimary: item.isPrimary,
        sortOrder: item.sortOrder,
      })),
    };
  }
}