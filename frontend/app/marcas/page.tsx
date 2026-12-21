import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getBrands } from "@/app/src/lib/api";
import { getBrandLogoUrl } from "@/app/src/lib/brand-logos";

export const metadata: Metadata = {
  title: "Marcas | Agropecuaria Tehuitzingo",
  description:
    "Conoce las marcas agropecuarias, veterinarias y de implementos disponibles en nuestro catálogo.",
};

async function MarcasContent() {
  const brands = await getBrands().catch(() => []);

  return (
    <>
      <div className="border-b border-[var(--border-subtle)] pb-5">
        <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent-papaya)]">
          Proveedores y fabricantes
        </span>
        <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          Marcas disponibles
        </h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Filtra el catálogo por proveedor o fabricante ({brands.length} marcas).
        </p>
      </div>

      {brands.length > 0 ? (
        <div className="grid grid-cols-1 gap-x-6 gap-y-8 pt-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {brands.map((brand) => {
            const logoSrc = getBrandLogoUrl(brand.slug);

            return (
              <Link
                key={brand.id}
                href={`/productos?brand=${brand.slug}`}
                className="group relative flex min-h-[68px] items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-3 pl-20 pr-5 text-[var(--text-primary)] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[var(--accent-papaya)] hover:shadow-md"
              >
                <div className="absolute -left-2.5 top-1/2 flex h-20 w-20 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[var(--accent-papaya)] bg-white p-1 shadow-md transition-transform duration-300 group-hover:scale-105">
                  <div className="relative h-full w-full overflow-hidden rounded-full">
                    <Image
                      src={logoSrc}
                      alt={`Logo de ${brand.name}`}
                      fill
                      sizes="80px"
                      className="object-contain"
                    />
                  </div>
                </div>

                <div className="flex w-full items-center justify-between gap-2 pl-2">
                  <span className="truncate font-semibold text-[var(--text-primary)] group-hover:text-[var(--brand-klein)] dark:group-hover:text-[#ff9d66]">
                    {brand.name}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[var(--accent-papaya)] transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-10 text-center text-sm text-[var(--text-muted)]">
          No se encontraron marcas registradas.
        </div>
      )}
    </>
  );
}

function MarcasFallback() {
  return (
    <div className="space-y-8">
      <div className="space-y-2 border-b border-[var(--border-subtle)] pb-5">
        <div className="h-4 w-36 animate-pulse rounded bg-[var(--bg-elevated)]" />
        <div className="h-9 w-64 animate-pulse rounded bg-[var(--bg-elevated)]" />
        <div className="h-4 w-80 animate-pulse rounded bg-[var(--bg-elevated)]" />
      </div>

      <div className="grid grid-cols-1 gap-x-6 gap-y-8 pt-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div
            key={idx}
            className="h-[76px] animate-pulse rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
          />
        ))}
      </div>
    </div>
  );
}

export default function MarcasPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8 bg-[var(--bg-page)] px-4 py-10 text-[var(--text-primary)] sm:px-6 lg:px-8">
      <Suspense fallback={<MarcasFallback />}>
        <MarcasContent />
      </Suspense>
    </div>
  );
}