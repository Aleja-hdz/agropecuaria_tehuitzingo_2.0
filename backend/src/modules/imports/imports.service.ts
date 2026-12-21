import { BadRequestException, Injectable } from '@nestjs/common';
import { parse } from 'csv-parse/sync';
import { Prisma } from '../../../generated/prisma/client';
import { PrismaService } from '../../prisma/prisma.service';

export interface CsvProductRow {
  sku?: string;
  nombre?: string;
  descripcion?: string;
  marca?: string;
  categoria?: string;
  especies?: string;
  contenido_valor?: string;
  contenido_unidad?: string;
  atributos_json?: string;
  activo?: string;
  publicado?: string;
}

export interface PreviewRowResult {
  rowNumber: number;
  action: 'CREATE' | 'UPDATE' | 'SKIP' | 'ERROR';
  skuPreview: string | null;
  name: string;
  slug: string;
  errors: string[];
  warnings: string[];
}

@Injectable()
export class ImportsService {
  constructor(private readonly prisma: PrismaService) {}

  private toSlug(value: string): string {
    return value
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  private parseBoolean(
    raw: string | undefined,
    defaultValue: boolean,
  ): boolean {
    if (!raw || !raw.trim()) return defaultValue;
    const normalized = raw.trim().toLowerCase();
    if (['true', '1', 'si', 'sí', 'yes'].includes(normalized)) return true;
    if (['false', '0', 'no'].includes(normalized)) return false;
    return defaultValue;
  }

  private formatSku(sequenceNumber: number): string {
    return `AT-${String(sequenceNumber).padStart(6, '0')}`;
  }

  private async getNextSkuSequence(): Promise<number> {
    const products = await this.prisma.product.findMany({
      where: {
        sku: {
          startsWith: 'AT-',
        },
      },
      select: { sku: true },
    });

    let maxSeq = 0;
    for (const item of products) {
      const match = /^AT-(\d+)$/.exec(item.sku.trim());
      if (match) {
        const num = Number(match[1]);
        if (num > maxSeq) maxSeq = num;
      }
    }

    return maxSeq + 1;
  }

  private parseCsvContent(csvContent: string): CsvProductRow[] {
    if (!csvContent || !csvContent.trim()) {
      throw new BadRequestException('El contenido del CSV está vacío.');
    }

    try {
      return parse(csvContent, {
        columns: true,
        skip_empty_lines: true,
        trim: true,
        bom: true,
      }) as CsvProductRow[];
    } catch (error) {
      throw new BadRequestException(
        `No se pudo leer el CSV: ${(error as Error).message}`,
      );
    }
  }

  private async evaluateRows(rows: CsvProductRow[]) {
    const [categories, brands, speciesList, existingProducts] =
      await Promise.all([
        this.prisma.category.findMany(),
        this.prisma.brand.findMany(),
        this.prisma.species.findMany(),
        this.prisma.product.findMany({
          select: { id: true, sku: true, slug: true, name: true },
        }),
      ]);

    const categoryBySlug = new Map(categories.map((c) => [c.slug, c]));
    const brandBySlug = new Map(brands.map((b) => [b.slug, b]));
    const speciesBySlug = new Map(speciesList.map((s) => [s.slug, s]));
    const productBySku = new Map(
      existingProducts.map((p) => [p.sku.toUpperCase(), p]),
    );
    const productBySlug = new Map(existingProducts.map((p) => [p.slug, p]));

    let nextSeq = await this.getNextSkuSequence();
    const seenSlugsInBatch = new Map<string, number>();
    const seenSkusInBatch = new Set<string>();

    const results: Array<{
      preview: PreviewRowResult;
      payload?: {
        sku: string;
        name: string;
        slug: string;
        description: string | null;
        netContentValue: Prisma.Decimal | null;
        netContentUnit: string | null;
        attributes: Prisma.InputJsonValue | Prisma.NullableJsonNullValueInput;
        isActive: boolean;
        isPublished: boolean;
        categoryId: string;
        brandId: string | null;
        speciesIds: string[];
        existingId?: string;
      };
    }> = [];

    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      const rowNumber = i + 2;
      const errors: string[] = [];
      const warnings: string[] = [];

      const name = row.nombre?.trim() ?? '';
      if (!name) {
        errors.push('El campo "nombre" es obligatorio.');
      }

      const netContentUnit = row.contenido_unidad?.trim() || null;
      const baseSlug = name ? this.toSlug(name) : '';
      let slug =
        baseSlug && netContentUnit
          ? `${baseSlug}-${this.toSlug(netContentUnit)}`
          : baseSlug;

      if (!slug) {
        errors.push('No se pudo generar un slug válido a partir del nombre.');
      }

      const categorySlug = row.categoria?.trim()
        ? this.toSlug(row.categoria.trim())
        : '';
      const category = categorySlug
        ? categoryBySlug.get(categorySlug)
        : undefined;
      if (!categorySlug) {
        errors.push('El campo "categoria" es obligatorio.');
      } else if (!category) {
        errors.push(
          `La categoría con slug "${categorySlug}" no existe en la base de datos.`,
        );
      }

      const brandSlug = row.marca?.trim()
        ? this.toSlug(row.marca.trim())
        : '';
      let brandId: string | null = null;
      if (brandSlug) {
        const brand = brandBySlug.get(brandSlug);
        if (!brand) {
          warnings.push(
            `La marca "${brandSlug}" no existe; se guardará sin marca asignada.`,
          );
        } else {
          brandId = brand.id;
        }
      }

      const speciesSlugs = (row.especies ?? '')
        .split(/[|,]+/)
        .map((s) => s.trim())
        .filter(Boolean)
        .map((s) => this.toSlug(s));

      const speciesIds: string[] = [];
      for (const spSlug of speciesSlugs) {
        const sp = speciesBySlug.get(spSlug);
        if (!sp) {
          warnings.push(
            `La especie "${spSlug}" no existe en el catálogo; se omitirá en esta fila.`,
          );
        } else if (!speciesIds.includes(sp.id)) {
          speciesIds.push(sp.id);
        }
      }

      let netContentValue: Prisma.Decimal | null = null;
      if (row.contenido_valor && row.contenido_valor.trim() !== '') {
        const parsedNum = Number(row.contenido_valor.trim().replace(',', '.'));
        if (Number.isNaN(parsedNum) || parsedNum <= 0) {
          errors.push(
            `Valor de contenido neto inválido: "${row.contenido_valor}".`,
          );
        } else {
          netContentValue = new Prisma.Decimal(parsedNum.toFixed(2));
        }
      }

      let attributes:
        | Prisma.InputJsonValue
        | Prisma.NullableJsonNullValueInput = Prisma.DbNull;
      if (row.atributos_json && row.atributos_json.trim() !== '') {
        try {
          attributes = JSON.parse(
            row.atributos_json.trim(),
          ) as Prisma.InputJsonValue;
        } catch {
          errors.push('El campo "atributos_json" no contiene un JSON válido.');
        }
      }

      const providedSku = row.sku?.trim().toUpperCase() || '';
      let finalSku = providedSku;
      let action: 'CREATE' | 'UPDATE' | 'SKIP' | 'ERROR' = 'CREATE';
      let existingId: string | undefined;

      if (providedSku) {
        if (seenSkusInBatch.has(providedSku)) {
          errors.push(`SKU duplicado dentro del mismo CSV: "${providedSku}".`);
        } else {
          seenSkusInBatch.add(providedSku);
        }

        const existingBySku = productBySku.get(providedSku);
        if (existingBySku) {
          action = 'UPDATE';
          existingId = existingBySku.id;
          finalSku = existingBySku.sku;
        }
      } else {
        finalSku = this.formatSku(nextSeq);
        nextSeq += 1;
      }

      if (slug) {
        const currentCount = seenSlugsInBatch.get(slug) ?? 0;
        seenSlugsInBatch.set(slug, currentCount + 1);
        if (currentCount > 0 && !existingId) {
          slug = `${slug}-${currentCount + 1}`;
          warnings.push(
            `Slug repetido en el lote; se asignó el slug "${slug}".`,
          );
        }

        const existingBySlug = productBySlug.get(slug);
        if (existingBySlug && existingBySlug.id !== existingId) {
          action = 'UPDATE';
          existingId = existingBySlug.id;
          finalSku = existingBySlug.sku;
        }
      }

      if (errors.length > 0) {
        action = 'ERROR';
      }

      results.push({
        preview: {
          rowNumber,
          action,
          skuPreview: action === 'ERROR' ? null : finalSku,
          name: name || '(Sin nombre)',
          slug,
          errors,
          warnings,
        },
        payload:
          action === 'ERROR' || !category
            ? undefined
            : {
                sku: finalSku,
                name,
                slug,
                description: row.descripcion?.trim() || null,
                netContentValue,
                netContentUnit,
                attributes,
                isActive: this.parseBoolean(row.activo, true),
                isPublished: this.parseBoolean(row.publicado, true),
                categoryId: category.id,
                brandId,
                speciesIds,
                existingId,
              },
      });
    }

    return results;
  }

  async previewCsv(csvContent: string) {
    const rows = this.parseCsvContent(csvContent);
    const evaluated = await this.evaluateRows(rows);
    const previews = evaluated.map((item) => item.preview);

    return {
      summary: {
        totalRows: previews.length,
        toCreate: previews.filter((r) => r.action === 'CREATE').length,
        toUpdate: previews.filter((r) => r.action === 'UPDATE').length,
        withErrors: previews.filter((r) => r.action === 'ERROR').length,
      },
      rows: previews,
    };
  }

  async commitCsv(csvContent: string) {
    const rows = this.parseCsvContent(csvContent);
    const evaluated = await this.evaluateRows(rows);

    let created = 0;
    let updated = 0;
    let skipped = 0;
    const errors: Array<{ rowNumber: number; name: string; errors: string[] }> =
      [];

    const validItems = evaluated.filter((item) => {
      if (item.preview.action === 'ERROR' || !item.payload) {
        skipped += 1;
        errors.push({
          rowNumber: item.preview.rowNumber,
          name: item.preview.name,
          errors: item.preview.errors,
        });
        return false;
      }
      return true;
    });

    await this.prisma.$transaction(
      async (tx) => {
        const speciesToCreate: Array<{ productId: string; speciesId: string }> =
          [];

        for (const item of validItems) {
          const p = item.payload!;

          if (p.existingId) {
            await tx.product.update({
              where: { id: p.existingId },
              data: {
                name: p.name,
                slug: p.slug,
                description: p.description,
                netContentValue: p.netContentValue,
                netContentUnit: p.netContentUnit,
                attributes: p.attributes,
                isActive: p.isActive,
                isPublished: p.isPublished,
                categoryId: p.categoryId,
                brandId: p.brandId,
              },
            });

            await tx.productSpecies.deleteMany({
              where: { productId: p.existingId },
            });

            for (const speciesId of p.speciesIds) {
              speciesToCreate.push({
                productId: p.existingId,
                speciesId,
              });
            }

            updated += 1;
          } else {
            const createdProduct = await tx.product.create({
              data: {
                sku: p.sku,
                name: p.name,
                slug: p.slug,
                description: p.description,
                netContentValue: p.netContentValue,
                netContentUnit: p.netContentUnit,
                attributes: p.attributes,
                isActive: p.isActive,
                isPublished: p.isPublished,
                categoryId: p.categoryId,
                brandId: p.brandId,
              },
            });

            for (const speciesId of p.speciesIds) {
              speciesToCreate.push({
                productId: createdProduct.id,
                speciesId,
              });
            }

            created += 1;
          }
        }

        if (speciesToCreate.length > 0) {
          await tx.productSpecies.createMany({
            data: speciesToCreate,
            skipDuplicates: true,
          });
        }
      },
      {
        maxWait: 10000,
        timeout: 30000,
      },
    );

    return {
      report: {
        created,
        updated,
        skipped,
        errorCount: errors.length,
      },
      errors,
      rows: evaluated.map((e) => e.preview),
    };
  }
}