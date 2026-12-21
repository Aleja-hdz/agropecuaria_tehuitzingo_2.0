import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ClipboardList,
  HeartHandshake,
  MapPin,
  MessageSquareText,
  Package,
  Pill,
  Scissors,
  Sparkles,
  Star,
  Stethoscope,
  Wheat,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Servicios | Agropecuaria Tehuitzingo",
  description:
    "Alimentos balanceados, medicamentos veterinarios, consultas veterinarias, implementos agropecuarios, esterilización y estética canina en Tehuitzingo, Puebla.",
};

const featuredServices = [
  {
    title: "Alimentos Balanceados",
    tag: "Nutrición animal",
    description:
      "Venta y distribución de alimentos de alta calidad para animales de granja y mascotas.",
    image:
      "https://ik.imagekit.io/agroteh/agropecuaria-tehuitzingo/assets/image5.jpeg?tr=w-900,q-80,f-auto",
    Icon: Wheat,
    ctaLabel: "Ver más",
    ctaHref: "/productos?category=alimentos-balanceados",
  },
  {
    title: "Medicamentos Veterinarios",
    tag: "Farmacia veterinaria",
    description:
      "Distribución de medicamentos veterinarios para todo tipo de animales.",
    image:
      "https://ik.imagekit.io/agroteh/agropecuaria-tehuitzingo/assets/image7.jpeg?tr=w-900,q-80,f-auto",
    Icon: Pill,
    ctaLabel: "Ver más",
    ctaHref: "/productos?category=medicamentos-veterinarios",
  },
  {
    title: "Consultas Veterinarias",
    tag: "Atención clínica",
    description:
      "Atención médico-veterinaria profesional para tus mascotas.",
    image:
      "https://ik.imagekit.io/agroteh/agropecuaria-tehuitzingo/assets/image12.jpeg?updatedAt=1797786773031?tr=w-900,q-80,f-auto",
    Icon: Stethoscope,
    ctaLabel: "Ver más",
    ctaHref: "/contacto?asunto=Consulta%20Veterinaria",
  },
  {
    title: "Implementos Agropecuarios",
    tag: "Equipo y granja",
    description:
      "Equipamiento y accesorios para el cuidado de tus animales.",
    image:
      "https://ik.imagekit.io/agroteh/agropecuaria-tehuitzingo/assets/image6.jpeg?tr=w-900,q-80,f-auto",
    Icon: Package,
    ctaLabel: "Ver más",
    ctaHref: "/productos?category=implementos",
  },
  {
    title: "Esterilización",
    tag: "Bienestar y control",
    description:
      "Campañas de esterilización animal para perros y gatos.",
    image:
      "https://ik.imagekit.io/agroteh/agropecuaria-tehuitzingo/assets/image13.jpeg?updatedAt=1797786773210?tr=w-900,q-80,f-auto",
    Icon: HeartHandshake,
    ctaLabel: "Ver más",
    ctaHref: "/contacto?asunto=Esterilizacion",
  },
  {
    title: "Estética Canina",
    tag: "Higiene y cuidado",
    description:
      "Servicios de baño y cuidado para tus perritos.",
    image:
      "https://ik.imagekit.io/agroteh/agropecuaria-tehuitzingo/assets/image14.jpeg?tr=w-900,q-80,f-auto",
    Icon: Scissors,
    ctaLabel: "Ver más",
    ctaHref: "/contacto?asunto=Estetica%20Canina",
  },
];

const supportServices = [
  {
    title: "Orientación en alimentos y nutrición",
    description:
      "Te ayudamos a ubicar el alimento balanceado o suplemento adecuado según la etapa productiva y especie (aves, ganado, porcinos, conejos o mascotas).",
    Icon: Sparkles,
    ctaLabel: "Ver alimentos",
    ctaHref: "/productos?category=alimentos-balanceados",
  },
  {
    title: "Apoyo en productos veterinarios e implementos",
    description:
      "Consulta disponibilidad de medicamentos, jaulas, voladeros, rascaderos y equipo ganadero con información clara de presentaciones y medidas.",
    Icon: ClipboardList,
    ctaLabel: "Explorar catálogo",
    ctaHref: "/productos",
  },
  {
    title: "Cotizaciones y pedidos especiales",
    description:
      "¿Buscas algún producto en volumen, presentación específica o un artículo que no ves en el listado? Escríbenos para revisar existencia y precios.",
    Icon: MessageSquareText,
    ctaLabel: "Solicitar cotización",
    ctaHref: "/contacto?asunto=Cotizacion",
  },
  {
    title: "Atención directa en Tehuitzingo",
    description:
      "Resuelve dudas sobre disponibilidad en tienda, horarios y puntos de contacto antes de acudir o realizar tu pedido.",
    Icon: MapPin,
    ctaLabel: "Ir a contacto",
    ctaHref: "/contacto",
  },
];

const testimonials = [
  {
    name: "Carlos Méndez",
    role: "Productor avícola · Tehuitzingo",
    rating: 5,
    comment:
      "Siempre encuentro el alimento balanceado que necesito para mis aves y me orientan con las presentaciones que más me convienen.",
  },
  {
    name: "María Guadalupe Torres",
    role: "Cliente de estética canina",
    rating: 5,
    comment:
      "Llevé a mi perro a baño y corte y lo atendieron con mucha paciencia. Quedó súper limpio y tranquilo.",
  },
  {
    name: "Roberto Salazar",
    role: "Ganadero de la región",
    rating: 5,
    comment:
      "Buen surtido en medicamentos veterinarios e implementos. Cuando pregunto por WhatsApp me confirman rápido si hay existencia.",
  },
  {
    name: "Fernanda Morales",
    role: "Dueña de mascota",
    rating: 5,
    comment:
      "Excelente atención en la consulta veterinaria. Me explicaron claramente el tratamiento y el seguimiento para mi gato.",
  },
  {
    name: "José Luis Herrera",
    role: "Cliente frecuente",
    rating: 5,
    comment:
      "Precios justos y buena variedad en marcas para granja y mascotas. Es mi primera opción aquí en Tehuitzingo.",
  },
];

export default function ServiciosPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 bg-[var(--bg-page)] px-4 py-10 text-[var(--text-primary)] sm:px-6 lg:px-8">
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--brand-klein)] px-6 py-8 text-white shadow-md sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="max-w-2xl space-y-2">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Nuestros servicios
            </h1>
            <p className="text-sm text-white/90 sm:text-base">
              Soluciones integrales en nutrición, salud veterinaria, cuidado de
              mascotas y equipamiento agropecuario en Tehuitzingo y la región.
            </p>
          </div>

          <Link
            href="/contacto"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[var(--brand-klein)] shadow transition-colors hover:bg-[var(--accent-papaya)] hover:text-white"
          >
            <span>Agendar o consultar</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent-papaya)]">
              Servicios principales
            </span>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Servicios en tienda y clínica veterinaria
            </h2>
          </div>
          <p className="text-xs text-[var(--text-muted)] sm:text-sm">
            Selecciona un servicio para explorar productos o solicitar cita
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredServices.map((srv) => {
            const { Icon } = srv;
            return (
              <article
                key={srv.title}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-md transition-all hover:-translate-y-1 hover:border-[var(--accent-papaya)] hover:shadow-xl"
              >
                <div>
                  <div className="relative h-44 w-full overflow-hidden bg-[var(--brand-klein)]">
                    <Image
                      src={srv.image}
                      alt={srv.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />

                    <div className="absolute top-3.5 left-3.5 z-10">
                      <span className="rounded-full bg-[var(--brand-klein)]/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-xs">
                        {srv.tag}
                      </span>
                    </div>

                    <div className="absolute right-4 bottom-3.5 z-10 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-papaya)] text-white shadow-lg">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="space-y-2.5 p-6">
                    <h3 className="text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--brand-klein)] dark:group-hover:text-[var(--accent-papaya)]">
                      {srv.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {srv.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-1">
                  <Link
                    href={srv.ctaHref}
                    className="inline-flex w-full items-center justify-between rounded-xl bg-[var(--brand-klein)] px-4 py-3 text-sm font-bold text-white transition-colors group-hover:bg-[var(--accent-papaya)]"
                  >
                    <span>{srv.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="space-y-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-sm sm:p-8">
        <div className="border-b border-[var(--border-subtle)] pb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent-papaya)]">
            Respaldo al cliente
          </span>
          <h2 className="text-xl font-bold text-[var(--text-primary)]">
            Asesoría y atención complementaria
          </h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Apoyo práctico antes y después de tu compra
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {supportServices.map((srv) => {
            const { Icon } = srv;
            return (
              <div
                key={srv.title}
                className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 transition-colors hover:border-[var(--brand-klein)]"
              >
                <div className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--accent-papaya)]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="text-base font-bold text-[var(--text-primary)]">
                      {srv.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
                      {srv.description}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pl-12">
                  <Link
                    href={srv.ctaHref}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[var(--brand-klein)] transition-colors hover:text-[var(--accent-papaya)] dark:text-[var(--accent-papaya-hover)] sm:text-sm"
                  >
                    <span>{srv.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="space-y-6 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-8 shadow-sm">
        <div className="px-6 sm:px-8">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent-papaya)]">
            Testimonios
          </span>
          <h2 className="text-2xl font-bold text-[var(--text-primary)]">
            Lo que dicen nuestros clientes
          </h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Experiencias de productores y familias de Tehuitzingo y la región.
          </p>
        </div>

        <div className="relative overflow-hidden">
          <div className="animate-marquee gap-5 px-4">
            {[...testimonials, ...testimonials].map((item, idx) => (
              <article
                key={`${item.name}-${idx}`}
                className="flex w-[290px] shrink-0 flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm transition-colors hover:border-[var(--accent-papaya)] sm:w-[340px]"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-[var(--accent-papaya)]">
                    {Array.from({ length: item.rating }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="h-4 w-4 fill-[var(--accent-papaya)]"
                      />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    &ldquo;{item.comment}&rdquo;
                  </p>
                </div>

                <div className="mt-5 border-t border-[var(--border-subtle)] pt-3">
                  <p className="text-sm font-bold text-[var(--text-primary)]">
                    {item.name}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    {item.role}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}