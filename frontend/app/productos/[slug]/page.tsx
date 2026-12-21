import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductCard } from "@/app/src/components/ProductCard";
import { ProductGallery } from "@/app/src/components/ProductGallery";
import { ApiError, getProductBySlug, getProducts } from "@/app/src/lib/api";

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>;
}

const HIDDEN_ATTRIBUTE_KEYS = new Set([
  "legacy_id",
  "origen_csv",
  "url_imagen_anterior",
]);

function formatAttributeLabel(key: string): string {
  return key
    .replaceAll("_", " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const product = await getProductBySlug(slug);
    const primaryImage =
      product.images.find((img) => img.isPrimary) ?? product.images[0];

    const summary =
      product.description?.trim() ||
      `${product.name} de ${product.brand?.name ?? "Agropecuaria Tehuitzingo"} en ${product.category?.name ?? "Catálogo"}. SKU: ${product.sku}.`;

    return {
      title: `${product.name} | Agropecuaria Tehuitzingo`,
      description: summary,
      openGraph: {
        title: product.name,
        description: summary,
        images: primaryImage ? [{ url: primaryImage.url }] : [],
      },
    };
  } catch {
    return {
      title: "Producto no encontrado | Agropecuaria Tehuitzingo",
    };
  }
}

async function ProductDetailContent({ params }: ProductDetailPageProps) {
  const { slug } = await params;

  let product;
  try {
    product = await getProductBySlug(slug);
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) {
      notFound();
    }
    throw err;
  }

  const categorySlug = product.category?.slug;
  const categoryName = product.category?.name ?? "Catálogo";
  const brandName = product.brand?.name ?? "Sin marca";

  const relatedRes = categorySlug
    ? await getProducts({
        category: categorySlug,
        limit: 5,
      }).catch(() => ({
        data: [],
        meta: { total: 0, page: 1, limit: 5, totalPages: 0 },
      }))
    : { data: [], meta: { total: 0, page: 1, limit: 5, totalPages: 0 } };

  const relatedProducts = relatedRes.data
    .filter((item) => item.slug !== product.slug)
    .slice(0, 4);

  const netContent =
    product.netContentValue && product.netContentUnit
      ? `${product.netContentValue} ${product.netContentUnit}`
      : null;

  const visibleAttributes =
    product.attributes && typeof product.attributes === "object"
      ? Object.entries(product.attributes).filter(
          ([key, val]) =>
            !HIDDEN_ATTRIBUTE_KEYS.has(key) &&
            val !== null &&
            val !== undefined &&
            String(val).trim() !== "",
        )
      : [];

  return (
    <div className="mx-auto max-w-7xl space-y-14 bg-[var(--bg-page)] px-4 py-10 text-[var(--text-primary)] sm:px-6 lg:px-8">
      <nav
        aria-label="Ruta de navegación"
        className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)] sm:text-sm"
      >
        <Link href="/" className="hover:text-[var(--accent-papaya)]">
          Inicio
        </Link>
        <span>/</span>
        <Link href="/productos" className="hover:text-[var(--accent-papaya)]">
          Catálogo
        </Link>
        {categorySlug && (
          <>
            <span>/</span>
            <Link
              href={`/productos?category=${categorySlug}`}
              className="hover:text-[var(--accent-papaya)]"
            >
              {categoryName}
            </Link>
          </>
        )}
        <span>/</span>
        <span className="font-semibold text-[var(--text-primary)]">
          {product.name}
        </span>
      </nav>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <ProductGallery images={product.images} productName={product.name} />

        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              {categorySlug ? (
                <Link
                  href={`/productos?category=${categorySlug}`}
                  className="rounded-full bg-[var(--brand-klein)] px-3 py-1 text-xs font-bold text-white hover:bg-[var(--brand-klein-hover)]"
                >
                  {categoryName}
                </Link>
              ) : (
                <span className="rounded-full bg-[var(--brand-klein)] px-3 py-1 text-xs font-bold text-white">
                  {categoryName}
                </span>
              )}

              {product.brand?.slug ? (
                <Link
                  href={`/productos?brand=${product.brand.slug}`}
                  className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-papaya)]"
                >
                  {brandName}
                </Link>
              ) : (
                <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-xs font-semibold text-[var(--text-secondary)]">
                  {brandName}
                </span>
              )}

              <span className="text-xs font-semibold text-[var(--text-muted)]">
                SKU: {product.sku}
              </span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {product.name}
            </h1>
          </div>

          {netContent && (
            <div className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm">
              <span className="text-[var(--text-muted)]">Contenido neto:</span>
              <span className="font-bold text-[var(--accent-papaya)]">
                {netContent}
              </span>
            </div>
          )}

          {product.description ? (
            <p className="text-base leading-relaxed text-[var(--text-secondary)]">
              {product.description}
            </p>
          ) : (
            <p className="text-sm italic text-[var(--text-muted)]">
              Consulta disponibilidad y presentaciones directamente en sucursal.
            </p>
          )}

          {product.species.length > 0 && (
            <div className="space-y-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Especies aplicables
              </h2>
              <div className="flex flex-wrap gap-2">
                {product.species.map((sp) => (
                  <Link
                    key={sp.id}
                    href={`/productos?species=${sp.slug}`}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-papaya)] hover:bg-[var(--brand-klein)] hover:text-white"
                  >
                    {sp.name}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {visibleAttributes.length > 0 && (
            <div className="space-y-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 shadow-sm">
              <h2 className="text-sm font-bold text-[var(--text-primary)]">
                Detalles y presentaciones
              </h2>
              <dl className="divide-y divide-[var(--border-subtle)] text-sm">
                {visibleAttributes.map(([key, val]) => (
                  <div
                    key={key}
                    className="flex flex-col gap-1 py-2.5 sm:flex-row sm:justify-between sm:gap-4"
                  >
                    <dt className="font-medium text-[var(--text-muted)]">
                      {formatAttributeLabel(key)}
                    </dt>
                    <dd className="font-semibold text-[var(--text-primary)] sm:text-right">
                      {Array.isArray(val) ? val.join(", ") : String(val)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href={`/contacto?producto=${encodeURIComponent(product.name)}&sku=${encodeURIComponent(product.sku)}`}
              className="rounded-xl bg-[var(--accent-papaya)] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[var(--accent-papaya-hover)]"
            >
              Consultar existencia o cotizar
            </Link>
            <Link
              href="/productos"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--brand-klein)]"
            >
              ← Volver al catálogo
            </Link>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="space-y-6 border-t border-[var(--border-subtle)] pt-10">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Más en {categoryName}
            </h2>
            {categorySlug && (
              <Link
                href={`/productos?category=${categorySlug}`}
                className="text-sm font-bold text-[var(--accent-papaya)] hover:underline"
              >
                Ver toda la categoría →
              </Link>
            )}
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="h-96 animate-pulse rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]" />
        </div>
      }
    >
      <ProductDetailContent params={params} />
    </Suspense>
  );
}