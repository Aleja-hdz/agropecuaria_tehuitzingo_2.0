"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Bird,
  Bone,
  Bug,
  Cat,
  CheckCircle2,
  Clock,
  Dog,
  Feather,
  Fish,
  HeartPulse,
  MapPin,
  MessageSquareText,
  Origami,
  PackageCheck,
  PawPrint,
  Rabbit,
  ShieldCheck,
  Shell,
  Sparkles,
  Sprout,
  Truck,
  Warehouse,
  Worm,
} from "lucide-react";
import { ProductCard } from "@/app/src/components/ProductCard";
import type { Category, Product, Species } from "@/app/src/types/catalog";

interface HomeShowcaseProps {
  products: Product[];
  totalProducts: number;
  categories: Category[];
  species: Species[];
}

const MAP_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2047.2903843994573!2d-98.28010870336172!3d18.33362343742467!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85cf1730307a8bbf%3A0x9c8894c5e99de724!2sVeterinaria%20Tehuitzingo!5e0!3m2!1ses-419!2smx!4v1797026629379!5m2!1ses-419!2smx";

const businessHours = [
  { days: "Lunes a viernes", hours: "08:30 – 18:30" },
  { days: "Sábado", hours: "08:30 – 18:00" },
  { days: "Domingo", hours: "08:30 – 17:00" },
];

const heroTabs = [
  {
    id: "catalogo",
    badge: "Tehuitzingo, Puebla",
    title: "Todo para tu granja, ganado y mascotas en un solo lugar",
    description:
      "Explora nuestro catálogo actualizado de alimentos balanceados, medicamentos veterinarios, implementos y accesorios.",
    image:
      "https://ik.imagekit.io/agroteh/agropecuaria-tehuitzingo/assets/image1.jpeg?tr=w-1400,q-80,f-auto",
    primaryCta: { label: "Explorar catálogo", href: "/productos" },
    secondaryCta: { label: "Contáctanos", href: "/contacto" },
  },
  {
    id: "nutricion",
    badge: "Alimentos y veterinaria",
    title: "Fórmulas balanceadas y cuidado sanitario en cada etapa",
    description:
      "Soluciones nutricionales y veterinarias seleccionadas para el rendimiento de tus animales.",
    image:
      "https://ik.imagekit.io/agroteh/agropecuaria-tehuitzingo/assets/image2.jpeg?tr=w-1400,q-80,f-auto",
    highlights: [
      "Aves, porcinos y ganado bovino",
      "Medicamentos y suplementos veterinarios",
      "Marcas líderes en nutrición animal",
    ],
    primaryCta: {
      label: "Ver alimentos",
      href: "/productos?category=alimentos-balanceados",
    },
    secondaryCta: {
      label: "Ver medicamentos",
      href: "/productos?category=medicamentos-veterinarios",
    },
  },
  {
    id: "implementos",
    badge: "Implementos y mascotas",
    title: "Equipamiento resistente para crianza y bienestar diario",
    description:
      "Encuentra jaulas, voladeros, bebederos y accesorios listos para tu granja o mascota.",
    image:
      "https://ik.imagekit.io/agroteh/agropecuaria-tehuitzingo/assets/image3.jpeg?tr=w-1400,q-80,f-auto",
    quickCards: [
      { label: "Jaulas y voladeros", href: "/productos?category=implementos" },
      {
        label: "Accesorios mascotas",
        href: "/productos?category=productos-para-mascotas",
      },
      { label: "Ver todas las marcas", href: "/marcas" },
    ],
    primaryCta: {
      label: "Ver implementos",
      href: "/productos?category=implementos",
    },
  },
  {
    id: "atencion",
    badge: "Atención directa",
    title: "Consulta existencias y arma tu pedido sin complicaciones",
    description:
      "¿Buscas un servicio o producto o necesitas cotizar por volumen? Escríbenos directo.",
    image:
      "https://ik.imagekit.io/agroteh/agropecuaria-tehuitzingo/assets/image4.jpeg?tr=w-1400,q-80,f-auto",
    steps: [
      "Ubica el servicio/producto que deseas en nuestro catálogo",
      "Envíanos tu consulta en menos de 1 minuto",
      "Recibe confirmación de existencia y precio",
    ],
    primaryCta: {
      label: "Solicitar cotización",
      href: "/contacto?asunto=Cotizacion",
    },
    secondaryCta: { label: "Ver servicios", href: "/servicios" },
  },
];

const categoryBackdropFallback: Record<string, string> = {
  "alimentos-balanceados":
    "https://ik.imagekit.io/agroteh/agropecuaria-tehuitzingo/assets/image5.jpeg?tr=w-800,q-80,f-auto",
  implementos:
    "https://ik.imagekit.io/agroteh/agropecuaria-tehuitzingo/assets/image6.jpeg?tr=w-800,q-80,f-auto",
  "medicamentos-veterinarios":
    "https://ik.imagekit.io/agroteh/agropecuaria-tehuitzingo/assets/image7.jpeg?tr=w-800,q-80,f-auto",
  "productos-para-mascotas":
    "https://images.unsplash.com/photo-1587300003388-59208cc962cb?tr=w-800,q-80,f-auto",
};

const defaultCategoryImages = [
  "https://ik.imagekit.io/agroteh/agropecuaria-tehuitzingo/assets/image5.jpeg?tr=w-800,q-80,f-auto",
  "https://ik.imagekit.io/agroteh/agropecuaria-tehuitzingo/assets/image6.jpeg?tr=w-800,q-80,f-auto",
  "https://ik.imagekit.io/agroteh/agropecuaria-tehuitzingo/assets/image7.jpeg?tr=w-800,q-80,f-auto",
  "https://images.unsplash.com/photo-1587300003388-59208cc962cb?tr=w-800,q-80,f-auto",
];

function getSpeciesVisual(slug: string, name: string) {
  const key = `${slug} ${name}`.toLowerCase();

  if (key.includes("apic")) {
    return {
      Icon: Bug,
      iconColor: "text-amber-500",
      badgeBg: "bg-amber-500/15 border-amber-500/40",
    };
  }
  if (key.includes("ornamental") || key.includes("ave")) {
    return {
      Icon: Origami,
      iconColor: "text-fuchsia-500",
      badgeBg: "bg-fuchsia-500/15 border-fuchsia-500/40",
    };
  }
  if (key.includes("aviar") || key.includes("gallo") || key.includes("pollo")) {
    return {
      Icon: Bird,
      iconColor: "text-orange-500",
      badgeBg: "bg-orange-500/15 border-orange-500/40",
    };
  }
  if (key.includes("bovin") || key.includes("ganad") || key.includes("vac")) {
    return {
      Icon: PawPrint,
      iconColor: "text-blue-600 dark:text-blue-400",
      badgeBg: "bg-blue-500/15 border-blue-500/40",
    };
  }
  if (key.includes("canin") || key.includes("perr")) {
    return {
      Icon: Dog,
      iconColor: "text-amber-600",
      badgeBg: "bg-amber-500/15 border-amber-500/40",
    };
  }
  if (key.includes("caprin") || key.includes("cabr")) {
    return {
      Icon: Sprout,
      iconColor: "text-emerald-600 dark:text-emerald-400",
      badgeBg: "bg-emerald-500/15 border-emerald-500/40",
    };
  }
  if (key.includes("cunic") || key.includes("conej")) {
    return {
      Icon: Rabbit,
      iconColor: "text-rose-500",
      badgeBg: "bg-rose-500/15 border-rose-500/40",
    };
  }
  if (key.includes("equin") || key.includes("caball")) {
    return {
      Icon: Shell,
      iconColor: "text-indigo-500",
      badgeBg: "bg-indigo-500/15 border-indigo-500/40",
    };
  }
  if (key.includes("felin") || key.includes("gat")) {
    return {
      Icon: Cat,
      iconColor: "text-purple-500",
      badgeBg: "bg-purple-500/15 border-purple-500/40",
    };
  }
  if (key.includes("ovin") || key.includes("borreg")) {
    return {
      Icon: ShieldCheck,
      iconColor: "text-teal-600 dark:text-teal-400",
      badgeBg: "bg-teal-500/15 border-teal-500/40",
    };
  }
  if (key.includes("porcin") || key.includes("cerd")) {
    return {
      Icon: Bone,
      iconColor: "text-pink-500",
      badgeBg: "bg-pink-500/15 border-pink-500/40",
    };
  }
  if (key.includes("reptil")) {
    return {
      Icon: Worm,
      iconColor: "text-lime-600 dark:text-lime-400",
      badgeBg: "bg-lime-500/15 border-lime-500/40",
    };
  }

  return {
    Icon: Fish,
    iconColor: "text-[#ff7b2c]",
    badgeBg: "bg-[#ff7b2c]/15 border-[#ff7b2c]/40",
  };
}

export function HomeShowcase({
  products,
  totalProducts,
  categories,
  species,
}: HomeShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroTabs.length);
    }, 6500);

    return () => clearInterval(timer);
  }, [isPaused]);

  const mainCategories = categories.filter((c) => !c.parentId).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl space-y-14 bg-[var(--bg-page)] px-4 py-8 text-[var(--text-primary)] sm:px-6 lg:px-8">
      {/* 1. Hero dinámico con transición fluida cada 6.5s */}
      <section
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--brand-klein)] text-white shadow-xl"
      >
        <div className="grid min-h-[380px] sm:min-h-[420px]">
          {heroTabs.map((tab, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={tab.id}
                aria-hidden={!isActive}
                className={`relative col-start-1 row-start-1 flex min-h-[380px] flex-col justify-center overflow-hidden transition-all duration-600 ease-in-out sm:min-h-[420px] ${
                  isActive
                    ? "pointer-events-auto z-10 translate-x-0 opacity-100"
                    : "pointer-events-none z-0 translate-x-3 opacity-0"
                }`}
              >
                <div className="absolute inset-y-0 right-0 w-full lg:w-[75%]">
                  <Image
                    src={tab.image}
                    alt={tab.title}
                    fill
                    priority={idx === 0}
                    sizes="(max-width: 1024px) 100vw, 80vw"
                    className="object-cover object-center"
                  />
                </div>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--brand-klein)] via-[var(--brand-klein)]/100 to-[var(--brand-klein)]/70 lg:bg-gradient-to-r lg:from-[var(--brand-klein)] lg:via-[var(--brand-klein)]/95 lg:to-transparent" />

                <div className="relative z-10 px-6 py-10 pb-14 sm:px-12">
                  <div className="max-w-xl space-y-5">
                    <span className="inline-block rounded-full bg-[var(--accent-papaya)] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-sm">
                      {tab.badge}
                    </span>

                    <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                      {tab.title}
                    </h1>

                    <p className="text-sm leading-relaxed text-white/95 sm:text-base">
                      {tab.description}
                    </p>

                    {tab.id === "catalogo" && (
                      <div className="flex flex-wrap gap-3 pt-1">
                        <Link
                          href={tab.primaryCta.href}
                          className="rounded-xl bg-[var(--accent-papaya)] px-5 py-3 text-sm font-bold text-white shadow transition-colors hover:bg-[var(--accent-papaya-hover)]"
                        >
                          {tab.primaryCta.label}
                        </Link>
                        {tab.secondaryCta && (
                          <Link
                            href={tab.secondaryCta.href}
                            className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-[var(--brand-klein)] shadow transition-colors hover:bg-zinc-100"
                          >
                            {tab.secondaryCta.label}
                          </Link>
                        )}
                      </div>
                    )}

                    {tab.id === "nutricion" && tab.highlights && (
                      <div className="space-y-4">
                        <ul className="space-y-1.5 text-sm font-medium text-white/95">
                          {tab.highlights.map((item) => (
                            <li key={item} className="flex items-center gap-2">
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-papaya)]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-3">
                          <Link
                            href={tab.primaryCta.href}
                            className="rounded-xl bg-[var(--accent-papaya)] px-5 py-2.5 text-sm font-bold text-white shadow transition-colors hover:bg-[var(--accent-papaya-hover)]"
                          >
                            {tab.primaryCta.label}
                          </Link>
                          {tab.secondaryCta && (
                            <Link
                              href={tab.secondaryCta.href}
                              className="rounded-xl border border-white/80 bg-black/25 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white hover:text-[var(--brand-klein)]"
                            >
                              {tab.secondaryCta.label}
                            </Link>
                          )}
                        </div>
                      </div>
                    )}

                    {tab.id === "implementos" && tab.quickCards && (
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                          {tab.quickCards.map((card) => (
                            <Link
                              key={card.label}
                              href={card.href}
                              className="rounded-xl border border-white/25 bg-black/30 px-3 py-2.5 text-xs font-bold text-white backdrop-blur-sm transition-colors hover:border-[#ff9d66] hover:bg-black/45"
                            >
                              <PackageCheck className="mb-1 h-4 w-4 text-[var(--accent-papaya)]" />
                              {card.label}
                            </Link>
                          ))}
                        </div>
                        <Link
                          href={tab.primaryCta.href}
                          className="inline-block rounded-xl bg-[var(--accent-papaya)] px-5 py-2.5 text-sm font-bold text-white shadow transition-colors hover:bg-[var(--accent-papaya-hover)]"
                        >
                          {tab.primaryCta.label}
                        </Link>
                      </div>
                    )}

                    {tab.id === "atencion" && tab.steps && (
                      <div className="space-y-4">
                        <div className="rounded-xl border border-white/20 bg-black/30 p-3.5 backdrop-blur-sm">
                          <ol className="space-y-1.5 text-xs font-medium text-white/95 sm:text-sm">
                            {tab.steps.map((step, i) => (
                              <li key={step} className="flex items-center gap-2">
                                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-papaya)] text-[11px] font-bold text-white">
                                  {i + 1}
                                </span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                        <div className="flex flex-wrap gap-3">
                          <Link
                            href={tab.primaryCta.href}
                            className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-papaya)] px-5 py-2.5 text-sm font-bold text-white shadow transition-colors hover:bg-[var(--accent-papaya-hover)]"
                          >
                            <MessageSquareText className="h-4 w-4" />
                            {tab.primaryCta.label}
                          </Link>
                          {tab.secondaryCta && (
                            <Link
                              href={tab.secondaryCta.href}
                              className="rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-[var(--brand-klein)] transition-colors hover:bg-zinc-100"
                            >
                              {tab.secondaryCta.label}
                            </Link>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="absolute bottom-5 left-6 z-20 flex items-center gap-2 sm:left-12">
          {heroTabs.map((tab, idx) => (
            <button
              key={tab.id}
              type="button"
              aria-label={`Ir a ${tab.badge}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? "w-8 bg-[var(--accent-papaya)]"
                  : "w-2 bg-white/45 hover:bg-white/75"
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. Categorías principales */}
      {mainCategories.length > 0 && (
        <section className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-[var(--text-primary)]">
                Categorías principales
              </h2>
              <p className="text-xs text-[var(--text-muted)] sm:text-sm">
                Acceso directo a nuestras líneas de productos principales
              </p>
            </div>
            <Link
              href="/categorias"
              className="text-sm font-bold text-[var(--accent-papaya)] hover:underline"
            >
              Ver todas →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {mainCategories.map((cat, idx) => {
              const bgImage =
                categoryBackdropFallback[cat.slug] ??
                defaultCategoryImages[idx % defaultCategoryImages.length];

              return (
                <Link
                  key={cat.id}
                  href={`/productos?category=${cat.slug}`}
                  className="group relative flex min-h-[190px] flex-col justify-end overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--brand-klein)] p-5 text-white shadow-sm transition-all hover:-translate-y-1 hover:border-[var(--accent-papaya)] hover:shadow-lg"
                >
                  <Image
                    src={bgImage}
                    alt={cat.name}
                    fill
                    loading={idx === 2 || cat.slug === "medicamentos-veterinarios" ? "eager" : "lazy"}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-[var(--brand-klein)]/30" />

                  <div className="relative z-10 space-y-1.5">
                    <span className="inline-block h-1 w-8 rounded-full bg-[var(--accent-papaya)] transition-all group-hover:w-14" />
                    <h3 className="text-lg font-bold leading-snug text-white">
                      {cat.name}
                    </h3>
                    <p className="text-xs font-semibold text-[var(--accent-papaya)] group-hover:underline">
                      Explorar categoría →
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* 3. Buscar por especie */}
      {species.length > 0 && (
        <section className="space-y-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 shadow-sm sm:p-6">
          <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              Buscar por especie
            </h2>
            <span className="text-xs font-medium text-[var(--text-muted)]">
              Filtra rápidamente según el animal que buscas
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
            {species.map((sp) => {
              const { Icon, iconColor, badgeBg } = getSpeciesVisual(
                sp.slug,
                sp.name,
              );
              return (
                <Link
                  key={sp.id}
                  href={`/productos?species=${sp.slug}`}
                  className="group flex items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-all hover:-translate-y-0.5 hover:border-[var(--accent-papaya)] hover:bg-[var(--brand-klein)] hover:text-white"
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${badgeBg}`}
                  >
                    <Icon
                      className={`h-4 w-4 ${iconColor} group-hover:text-white`}
                    />
                  </span>
                  <span className="truncate">{sp.name}</span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* 4. Productos destacados */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
          <div>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Productos destacados
            </h2>
            <p className="text-sm text-[var(--text-muted)]">
              Recién actualizados con disponibilidad en catálogo
            </p>
          </div>
          <Link
            href="/productos"
            className="rounded-lg bg-[var(--brand-klein)] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[var(--brand-klein-hover)] sm:text-sm"
          >
            Ver catálogo completo →
          </Link>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-10 text-center text-sm text-[var(--text-muted)]">
            Sin productos por el momento. Vuelve más tarde para ver novedades en catálogo.
          </div>
        )}
      </section>

      {/* 5. Navegación rápida del sitio */}
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-sm sm:p-8">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              Navegación rápida del sitio
            </h2>
            <p className="text-sm text-[var(--text-muted)]">
              Ve directo a la sección que necesites consultar
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--brand-klein)] dark:text-[var(--accent-papaya)]">
            <Warehouse className="h-4 w-4" /> Agropecuaria Tehuitzingo
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            href="/productos"
            className="group rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 transition-all hover:border-[var(--accent-papaya)]"
          >
            <p className="text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-papaya)]">
              Catálogo completo →
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Busca por SKU, nombre, categoría, especie o marca.
            </p>
          </Link>

          <Link
            href="/marcas"
            className="group rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 transition-all hover:border-[var(--accent-papaya)]"
          >
            <p className="text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-papaya)]">
              Marcas registradas →
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Consulta todas las marcas disponibles en tienda.
            </p>
          </Link>

          <Link
            href="/servicios"
            className="group rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 transition-all hover:border-[var(--accent-papaya)]"
          >
            <p className="text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-papaya)]">
              Servicios y asesoría →
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Orientación en nutrición, equipo y cotizaciones.
            </p>
          </Link>

          <Link
            href="/contacto"
            className="group rounded-xl border border-[var(--accent-papaya)]/60 bg-[var(--brand-klein)] p-4 text-white transition-all hover:bg-[var(--brand-klein-hover)]"
          >
            <p className="flex items-center gap-1.5 text-sm font-bold text-white">
              <Truck className="h-4 w-4 text-[#ff9d66]" /> Contacto directo →
            </p>
            <p className="mt-1 text-xs text-white/85">
              Pregunta por existencias o solicita tu cotización.
            </p>
          </Link>
        </div>
      </section>

      {/* 6. Ubicación, horarios de atención y acceso a contacto */}
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 shadow-sm sm:p-8">
        <div className="mb-6 flex flex-col justify-between gap-3 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent-papaya)]">
              Visítanos en tienda
            </span>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Ubicación y horarios de atención
            </h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              Encuéntranos en Tehuitzingo, Puebla para recibir atención directa.
            </p>
          </div>
          <Link
            href="/contacto"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent-papaya)] px-5 py-2.5 text-sm font-bold text-white shadow transition-colors hover:bg-[var(--accent-papaya-hover)]"
          >
            <MessageSquareText className="h-4 w-4" />
            Ir a contacto →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] lg:col-span-7">
            <iframe
              src={MAP_EMBED_SRC}
              title="Ubicación de Agropecuaria Tehuitzingo en Google Maps"
              className="h-80 w-full border-0 sm:h-96"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="flex flex-col justify-between space-y-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 lg:col-span-5">
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-klein)] text-white">
                  <MapPin className="h-4 w-4 text-[var(--accent-papaya)]" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[var(--text-primary)]">
                    Dirección de referencia
                  </h3>
                  <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                    Tehuitzingo, Puebla, México - Entre el OXXO y Mi Super Rosy
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
                  <Clock className="h-4 w-4 text-[var(--accent-papaya)]" />
                  <span>Horarios de atención</span>
                </div>
                <dl className="divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 text-xs sm:text-sm">
                  {businessHours.map((item) => (
                    <div
                      key={item.days}
                      className="flex items-center justify-between gap-3 py-2.5"
                    >
                      <dt className="font-semibold text-[var(--text-primary)]">
                        {item.days}
                      </dt>
                      <dd className="text-right font-medium text-[var(--text-secondary)]">
                        {item.hours}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="space-y-3 border-t border-[var(--border-subtle)] pt-4">
              <p className="text-xs text-[var(--text-muted)]">
                ¿Tienes dudas sobre existencias, presentaciones o pedidos antes de
                acudir?
              </p>
              <Link
                href="/contacto"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--brand-klein)] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[var(--brand-klein-hover)]"
              >
                <MessageSquareText className="h-4 w-4 text-[var(--accent-papaya)]" />
                Escribenos
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}