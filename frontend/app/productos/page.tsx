import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CatalogFilters } from "@/app/src/components/CatalogFilters";
import { ProductCard } from "@/app/src/components/ProductCard";
import {
  getBrands,
  getCategories,
  getProducts,
  getSpecies,
} from "@/app/src/lib/api";
import type { ProductQueryParams } from "@/app/src/types/catalog";

export const metadata: Metadata = {
  title: "Catálogo de Productos | Agropecuaria Tehuitzingo",
  description:
    "Consulta y filtra nuestro catálogo completo de productos agropecuarios, alimentos, medicamentos e implementos por categoría, especie o marca.",
};

interface ProductosPageProps {
  searchParams: Promise<{
    page?: string;
    limit?: string;
    search?: string;
    category?: string;
    brand?: string;
    species?: string;
    sort?: string;
  }>;
}

function buildPageHref(
  currentParams: Record<string, string | undefined>,
  targetPage: number,
) {
  const params = new URLSearchParams();
  Object.entries(currentParams).forEach(([k, v]) => {
    if (v && v.trim() !== "" && k !== "page") {
      params.set(k, v.trim());
    }
  });
  if (targetPage > 1) {
    params.set("page", String(targetPage));
  }
  const qs = params.toString();
  return qs ? `/productos?${qs}` : "/productos";
}

export default async function ProductosPage({
  searchParams,
}: ProductosPageProps) {
  const resolvedParams = await searchParams;

  const page = Math.max(1, Number(resolvedParams.page) || 1);
  const limit = Math.min(48, Math.max(1, Number(resolvedParams.limit) || 12));
  const sort: ProductQueryParams["sort"] =
    resolvedParams.sort === "name_asc" || resolvedParams.sort === "name_desc"
      ? resolvedParams.sort
      : "newest";

  const [productsRes, categories, brands, species] = await Promise.all([
    getProducts({
      page,
      limit,
      search: resolvedParams.search,
      category: resolvedParams.category,
      brand: resolvedParams.brand,
      species: resolvedParams.species,
      sort,
    }).catch(() => ({
      data: [],
      meta: { total: 0, page: 1, limit, totalPages: 0 },
    })),
    getCategories().catch(() => []),
    getBrands().catch(() => []),
    getSpecies().catch(() => []),
  ]);

  const { data: products, meta } = productsRes;

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            Catálogo de productos
          </h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Mostrando {products.length} de {meta.total} productos disponibles
          </p>
        </div>
      </div>

      <Suspense
        fallback={
          <div className="h-36 animate-pulse rounded-2xl border border-zinc-200 bg-white" />
        }
      >
        <CatalogFilters
          categories={categories}
          brands={brands}
          species={species}
        />
      </Suspense>

      {products.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Paginación */}
          {meta.totalPages > 1 && (
            <nav
              aria-label="Paginación de productos"
              className="flex items-center justify-between border-t border-zinc-200 pt-6"
            >
              <p className="text-sm text-zinc-600">
                Página <span className="font-semibold">{meta.page}</span> de{" "}
                <span className="font-semibold">{meta.totalPages}</span>
              </p>

              <div className="flex items-center gap-2">
                {meta.page > 1 ? (
                  <Link
                    href={buildPageHref(resolvedParams, meta.page - 1)}
                    className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
                  >
                    ← Anterior
                  </Link>
                ) : (
                  <span className="cursor-not-allowed rounded-lg border border-zinc-200 bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-400">
                    ← Anterior
                  </span>
                )}

                {meta.page < meta.totalPages ? (
                    <Link
                        href={buildPageHref(resolvedParams, meta.page + 1)}
                        className="rounded-lg bg-[var(--brand-klein)] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[var(--brand-klein-hover)]"
                    >
                        Siguiente →
                    </Link>
                    ) : (
                    <span className="cursor-not-allowed rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-muted)] opacity-60">
                        Siguiente →
                    </span>
                )}
              </div>
            </nav>
          )}
        </>
      ) : (
        <div className="rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-6 py-14 text-center text-[var(--text-primary)]">
            <h2 className="text-lg font-bold text-[var(--text-primary)]">
                No encontramos productos con esos criterios
            </h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
                Intenta limpiar los filtros o buscar con otro término o SKU.
            </p>
            <Link
                href="/productos"
                className="mt-5 inline-block rounded-lg bg-[var(--accent-papaya)] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[var(--accent-papaya-hover)]"
            >
                Ver todo el catálogo
            </Link>
        </div>
      )}
    </div>
  );
}