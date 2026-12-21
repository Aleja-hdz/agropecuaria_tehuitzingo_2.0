import type { Metadata } from "next";
import { Suspense } from "react";
import { ChevronDown, Clock, HelpCircle, MapPin } from "lucide-react";
import {
  FaEnvelope,
  FaFacebook,
  FaInstagram,
  FaPhone,
  FaWhatsapp,
} from "react-icons/fa6";
import { ContactForm } from "@/app/src/components/ContactForm";

export const metadata: Metadata = {
  title: "Contacto | Agropecuaria Tehuitzingo",
  description:
    "Contáctanos para consultar disponibilidad de productos, precios o cotizaciones en Tehuitzingo, Puebla.",
};

const MAP_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2047.2903843994573!2d-98.28010870336172!3d18.33362343742467!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85cf1730307a8bbf%3A0x9c8894c5e99de724!2sVeterinaria%20Tehuitzingo!5e0!3m2!1ses-419!2smx!4v1797026629379!5m2!1ses-419!2smx";

const CONTACT_INFO = {
  phoneDisplay: "+52 274 741 1374",
  phoneHref: "tel:+522747411374",
  whatsappNumber: "522747411374",
  whatsappMessage:
    "Hola, me gustaría recibir información sobre productos o servicios de Agropecuaria Tehuitzingo.",
  email: "agropecuariatehuitzingo@gmail.com",
  instagramUrl: "https://www.instagram.com/agropecuariatehuitzingo?avpt=MWc0bmRlZGNqamF6eg==",
  facebookUrl: "https://www.facebook.com/share/1A9d8caG7a/",
  address: "Carretera Internacional S/N, sección 1ra, Tehuitzingo, Puebla",
  reference: "Estamos ubicados entre el OXXO y la tienda Mi Super Rosy",
};

const businessHours = [
  { days: "Lunes a viernes", hours: "08:30 – 18:30" },
  { days: "Sábado", hours: "08:30 – 18:00" },
  { days: "Domingo", hours: "08:30 – 17:00" },
];

const faqs = [
  {
    question: "¿Cómo puedo consultar precios y disponibilidad?",
    answer:
      "Puedes escribirnos directamente por WhatsApp, usar el formulario de esta página o llamarnos por teléfono indicando el nombre o SKU del producto que buscas.",
  },
  {
    question: "¿Manejan ventas por bulto o cotizaciones por volumen?",
    answer:
      "Sí. Atendemos tanto compras individuales como pedidos por volumen en alimentos balanceados, medicamentos veterinarios e implementos. Solicita tu cotización para confirmarte existencias y precio.",
  },
  {
    question: "¿Puedo apartar un producto y recogerlo en tienda?",
    answer:
      "Sí, escríbenos por WhatsApp para verificar existencia en sucursal y coordinar el apartado antes de pasar a recogerlo en nuestra dirección de Tehuitzingo.",
  },
  {
    question: "¿Qué horarios de atención tienen en tienda?",
    answer:
      "Atendemos de lunes a viernes de 08:30 a 18:30 horas, sábados 08:30 a 18:00 horas y domingos de 08:30 a 17:00 horas. Estamos ubicados entre el OXXO y la tienda Mi Super Rosy.",
  },
  {
    question: "¿Qué hago si no encuentro una marca o presentación en el catálogo?",
    answer:
      "Envíanos un mensaje con el nombre del producto, marca o presentación que necesitas. Revisamos si lo tenemos en tienda o si podemos conseguírtelo sobre pedido.",
  },
];

interface ContactoContentProps {
  searchParams: Promise<{
    producto?: string;
    sku?: string;
    asunto?: string;
  }>;
}

async function ContactoContent({ searchParams }: ContactoContentProps) {
  const params = await searchParams;

  const initialSubject = params.producto
    ? `Consulta sobre: ${params.producto}`
    : params.asunto ?? "";

  const initialMessage = params.producto
    ? `Hola, me gustaría consultar disponibilidad y precio de "${params.producto}"${params.sku ? ` (SKU: ${params.sku})` : ""}.`
    : "";

  return (
    <ContactForm
      key={`${initialSubject}::${initialMessage}`}
      initialSubject={initialSubject}
      initialMessage={initialMessage}
    />
  );
}

export default function ContactoPage({ searchParams }: ContactoContentProps) {
  const whatsappHref = "https://wa.link/83ym7q";

  return (
    <div className="mx-auto max-w-6xl space-y-10 bg-[var(--bg-page)] px-4 py-10 text-[var(--text-primary)] sm:px-6 lg:px-8">
      <div className="max-w-2xl space-y-2 border-b border-[var(--border-subtle)] pb-5">
        <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent-papaya)]">
          Atención directa
        </span>
        <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          Contáctanos
        </h1>
        <p className="text-sm text-[var(--text-muted)] sm:text-base">
          Envíanos tus dudas sobre existencia, presentaciones o cotizaciones y te
          atenderemos a la brevedad.
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Suspense
            fallback={
              <div className="h-96 animate-pulse rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]" />
            }
          >
            <ContactoContent searchParams={searchParams} />
          </Suspense>

          <section className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 shadow-sm sm:p-6">
            <div className="mb-4 flex flex-col justify-between gap-2 border-b border-[var(--border-subtle)] pb-4 sm:flex-row sm:items-end">
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent-papaya)]">
                  Visítanos en tienda
                </span>
                <h2 className="text-xl font-bold text-[var(--text-primary)]">
                  Ubicación y dirección
                </h2>
                <p className="flex items-start gap-2 text-sm text-[var(--text-primary)]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-papaya)]" />
                  <span>
                    <strong>{CONTACT_INFO.address}</strong>
                    <span className="block text-xs text-[var(--text-muted)] sm:text-sm">
                      {CONTACT_INFO.reference}
                    </span>
                  </span>
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <iframe
                src={MAP_EMBED_SRC}
                title="Ubicación de Agropecuaria Tehuitzingo en Google Maps"
                className="h-64 w-full border-0 sm:h-72"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </section>
        </div>

        <aside className="flex flex-col gap-5 lg:sticky lg:top-24">
          <div className="rounded-2xl border-2 border-emerald-500/60 bg-emerald-500/10 p-5 text-[var(--text-primary)] shadow-sm dark:border-emerald-400/50 dark:bg-emerald-500/15">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
                <FaWhatsapp className="h-6 w-6" />
              </span>
              <div className="space-y-1">
                <span className="inline-block rounded-full bg-emerald-600 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  Atención más rápida
                </span>
                <h2 className="text-lg font-bold text-[var(--text-primary)]">
                  Escríbenos por WhatsApp
                </h2>
                <p className="text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
                  Es el canal donde respondemos más rápido sobre existencias,
                  precios y pedidos.
                </p>
              </div>
            </div>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow transition-colors hover:bg-emerald-700"
            >
              <FaWhatsapp className="h-4 w-4" />
              Enviar mensaje por WhatsApp
            </a>
          </div>

          <div className="space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 shadow-sm">
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              Canales y redes sociales
            </h2>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={CONTACT_INFO.phoneHref}
                className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-papaya)]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--brand-klein)] text-white">
                  <FaPhone className="h-4 w-4" />
                </span>
                <span className="truncate">{CONTACT_INFO.phoneDisplay}</span>
              </a>

              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-papaya)]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-600 text-white">
                  <FaEnvelope className="h-4 w-4" />
                </span>
                <span className="truncate">{CONTACT_INFO.email}</span>
              </a>

              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-papaya)]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-white">
                  <FaInstagram className="h-4 w-4" />
                </span>
                <span className="truncate">Instagram</span>
              </a>

              <a
                href={CONTACT_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-papaya)]"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
                  <FaFacebook className="h-4 w-4" />
                </span>
                <span className="truncate">Facebook</span>
              </a>
            </div>
          </div>

          <div className="space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 shadow-sm">
            <div className="flex items-center gap-2 text-base font-bold text-[var(--text-primary)]">
              <Clock className="h-4 w-4 text-[var(--accent-papaya)]" />
              <h2>Horarios de atención</h2>
            </div>

            <dl className="divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-xs sm:text-sm">
              {businessHours.map((item) => (
                <div
                  key={item.days}
                  className="flex items-center justify-between gap-2 py-2.5"
                >
                  <dt className="font-semibold text-[var(--text-primary)]">
                    {item.days}
                  </dt>
                  <dd className="text-right font-medium text-[var(--text-muted)]">
                    {item.hours}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>

      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 shadow-sm sm:p-8">
        <div className="mb-6 space-y-1.5 border-b border-[var(--border-subtle)] pb-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--accent-papaya)]">
            <HelpCircle className="h-3.5 w-3.5" />
            Resuelve tus dudas
          </span>
          <h2 className="text-2xl font-bold text-[var(--text-primary)]">
            Preguntas frecuentes
          </h2>
          <p className="text-sm text-[var(--text-muted)]">
            Respuestas rápidas sobre pedidos, horarios, disponibilidad y
            visitas en tienda.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] transition-colors open:border-[var(--accent-papaya)]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-3.5 text-sm font-semibold text-[var(--text-primary)] sm:px-5 sm:text-base [&::-webkit-details-marker]:hidden">
                <span>{faq.question}</span>
                <ChevronDown className="h-4 w-4 shrink-0 text-[var(--accent-papaya)] transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <div className="border-t border-[var(--border-subtle)] px-4 py-3.5 text-sm leading-relaxed text-[var(--text-muted)] sm:px-5">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}