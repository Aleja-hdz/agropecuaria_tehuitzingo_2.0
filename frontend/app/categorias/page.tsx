import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  HeartHandshake,
  Pill,
  Shapes,
  ShoppingBag,
  Wheat,
} from "lucide-react";
import { getCategories } from "@/app/src/lib/api";

export const metadata: Metadata = {
  title: "Categorías de Productos | Agropecuaria Tehuitzingo",
  description:
    "Explora las categorías y subcategorías de alimentos balanceados, medicamentos veterinarios, implementos y accesorios.",
};

const categoryBackdropBySlug: Record<string, string> = {
  "alimentos-balanceados":
    "https://ik.imagekit.io/agroteh/agropecuaria-tehuitzingo/assets/image8.jpg?tr=w-900,q-80,f-auto",
  implementos:
    "https://ik.imagekit.io/agroteh/agropecuaria-tehuitzingo/assets/image9.png?tr=w-900,q-80,f-auto",
  "medicamentos-veterinarios":
    "https://ik.imagekit.io/agroteh/agropecuaria-tehuitzingo/assets/image10.png?tr=w-900,q-80,f-auto",
  "productos-para-mascotas":
    "https://ik.imagekit.io/agroteh/agropecuaria-tehuitzingo/assets/image11.jpeg?tr=w-900,q-80,f-auto",
};

const fallbackBackdrops = [
  "https://ik.imagekit.io/agroteh/agropecuaria-tehuitzingo/assets/image5.jpeg?tr=w-900,q-80,f-auto",
  "https://ik.imagekit.io/agroteh/agropecuaria-tehuitzingo/assets/image6.jpeg?tr=w-900,q-80,f-auto",
  "https://ik.imagekit.io/agroteh/agropecuaria-tehuitzingo/assets/image7.jpeg?tr=w-900,q-80,f-auto",
  "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=900&q=80",
];

const CATEGORY_COPY: Record<
  string,
  {
    badge: string;
    description: string;
    filterLabel: string;
    ctaLabel: string;
  }
> = {
  "alimentos-balanceados": {
    badge: "Nutrición y engorda",
    description:
      "Costales y fórmulas para etapas de inicio, desarrollo y postura en aves, ganado, cerdos y animales de traspatio.",
    filterLabel: "Por etapa y especie",
    ctaLabel: "Ver alimentos",
  },
  implementos: {
    badge: "Equipo y manejo",
    description:
      "Comederos, bebederos, jaulas, voladeros, correas y accesorios de campo listos para el trabajo diario.",
    filterLabel: "Por medida y uso",
    ctaLabel: "Ver implementos",
  },
  "medicamentos-veterinarios": {
    badge: "Salud y prevención",
    description:
      "Desparasitantes, antibióticos, vitaminas y soluciones clínicas de laboratorios respaldados para tu hato o mascota.",
    filterLabel: "Por vía y laboratorio",
    ctaLabel: "Ver medicamentos",
  },
  "productos-para-mascotas": {
    badge: "Compañía en casa",
    description:
      "Croquetas, premios, higiene, camas y juguetes pensados para el bienestar cotidiano de perros y gatos.",
    filterLabel: "Cuidado diario",
    ctaLabel: "Ver mascotas",
  },
};

function getCategoryVisual(slug: string, name: string) {
  const key = `${slug} ${name}`.toLowerCase();

  if (key.includes("aliment") || key.includes("nutric")) {
    return {
      Icon: Wheat,
      badgeClass: "bg-amber-500/20 text-amber-300 border-amber-400/40",
    };
  }
  if (key.includes("medic") || key.includes("veterin") || key.includes("salud")) {
    return {
      Icon: Pill,
      badgeClass: "bg-sky-500/20 text-sky-300 border-sky-400/40",
    };
  }
  if (key.includes("mascot") || key.includes("perr") || key.includes("gat")) {
    return {
      Icon: HeartHandshake,
      badgeClass: "bg-rose-500/20 text-rose-300 border-rose-400/40",
    };
  }
  if (key.includes("implement") || key.includes("jaul") || key.includes("equip")) {
    return {
      Icon: Shapes,
      badgeClass: "bg-orange-500/20 text-orange-300 border-orange-400/40",
    };
  }

  return {
    Icon: ShoppingBag,
    badgeClass: "bg-white/15 text-white border-white/30",
  };
}

async function CategoriasContent() {
  const categories = await getCategories().catch(() => []);

  const topLevel = categories.filter((cat) => !cat.parentId);
  const childrenByParent = new Map<string, typeof categories>();

  for (const cat of categories) {
    if (cat.parentId) {
      const current = childrenByParent.get(cat.parentId) ?? [];
      current.push(cat);
      childrenByParent.set(cat.parentId, current);
    }
  }

  if (topLevel.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-10 text-center text-sm text-[var(--text-muted)]">
        No hay categorías disponibles por el momento.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {topLevel.map((category, idx) => {
        const subcats = childrenByParent.get(category.id) ?? [];
        const { Icon, badgeClass } = getCategoryVisual(
          category.slug,
          category.name,
        );
        const backdropUrl =
          categoryBackdropBySlug[category.slug] ??
          fallbackBackdrops[idx % fallbackBackdrops.length];
        const copy = CATEGORY_COPY[category.slug];

        return (
          <article
            key={category.id}
            className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[var(--accent-papaya)] hover:shadow-lg"
          >
            <div>
              <div className="relative flex min-h-[145px] flex-col justify-end overflow-hidden bg-[var(--brand-klein)] p-5 text-white">
                <Image
                  src={backdropUrl}
                  alt={category.name}
                  fill
                  loading={idx === 2 ? "eager" : undefined}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-[var(--brand-klein)]/35" />

                <div className="relative z-10 flex items-end justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${badgeClass} backdrop-blur-xs`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--accent-papaya)]">
                        {subcats.length > 0
                          ? `${subcats.length} subcategorías`
                          : copy?.badge ?? "Categoría directa"}
                      </span>
                      <Link
                        href={`/productos?category=${category.slug}`}
                        className="text-xl font-bold text-white transition-colors hover:text-[var(--accent-papaya)] sm:text-2xl"
                      >
                        {category.name}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[var(--bg-elevated)] p-5">
                {subcats.length > 0 ? (
                  <div className="space-y-2.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      Subcategorías disponibles
                    </p>
                    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {subcats.map((sub) => (
                        <li key={sub.id}>
                          <Link
                            href={`/productos?category=${sub.slug}`}
                            className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-papaya)] hover:text-[var(--accent-papaya)]"
                          >
                            <span className="truncate">{sub.name}</span>
                            <ChevronRight className="h-4 w-4 shrink-0 text-[var(--accent-papaya)]" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p className="text-sm text-[var(--text-secondary)]">
                    {copy?.description ?? (
                      <>
                        Consulta todos los artículos disponibles en{" "}
                        <strong className="text-[var(--text-primary)]">
                          {category.name}
                        </strong>{" "}
                        desde el catálogo principal.
                      </>
                    )}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3.5">
              <span className="text-xs font-medium text-[var(--text-muted)]">
                {copy?.filterLabel ?? "Filtrar por línea"}
              </span>
              <Link
                href={`/productos?category=${category.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--brand-klein)] transition-colors hover:text-[var(--accent-papaya)] dark:text-[-var(--accent-papaya)]"
              >
                <span>{copy?.ctaLabel ?? "Ver productos"}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}

function CategoriasFallback() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="h-64 animate-pulse rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
        />
      ))}
    </div>
  );
}

export default function CategoriasPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-10 bg-[var(--bg-page)] px-4 py-10 text-[var(--text-primary)] sm:px-6 lg:px-8">
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--brand-klein)] px-6 py-8 text-white shadow-md sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="max-w-2xl space-y-2">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Categorías del catálogo
            </h1>
            <p className="text-sm text-white/90 sm:text-base">
              Explora nuestras líneas principales para encontrar
              rápidamente alimentos, medicamentos, implementos y accesorios.
            </p>
          </div>

          <Link
            href="/productos"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[var(--brand-klein)] shadow transition-colors hover:bg-[var(--accent-papaya)] hover:text-white"
          >
            <span>Ver todos los productos</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <Suspense fallback={<CategoriasFallback />}>
        <CategoriasContent />
      </Suspense>
    </div>
  );
}