import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/app/src/types/catalog";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const primaryImage =
    product.images.find((img) => img.isPrimary) ?? product.images[0];

  const netContent =
    product.netContentValue && product.netContentUnit
      ? `${product.netContentValue} ${product.netContentUnit}`
      : null;

  const categoryName = product.category?.name ?? "Catálogo";
  const brandName = product.brand?.name ?? "Sin marca";

  return (
    <Link
      href={`/productos/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent-papaya)] hover:shadow-md"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-[var(--bg-surface)]">
        {primaryImage ? (
          <Image
            src={primaryImage.url}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-[var(--text-muted)]">
            Sin imagen
          </div>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-[var(--brand-klein)] px-2.5 py-1 text-xs font-semibold text-white">
          {categoryName}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between bg-[var(--bg-elevated)] p-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-papaya)]">
            {brandName}
          </p>
          <h3 className="mt-1 line-clamp-2 text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--brand-klein)] dark:group-hover:text-[var(--accent-papaya-hover)]">
            {product.name}
          </h3>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-muted)]">
          <span>SKU: {product.sku}</span>
          {netContent && (
            <span className="rounded bg-[var(--bg-surface)] px-2 py-0.5 font-semibold text-[var(--text-secondary)]">
              {netContent}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}