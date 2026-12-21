"use client";

import { useEffect, useState, type FormEvent } from "react";
import { FaWhatsapp } from "react-icons/fa6";

interface ContactFormProps {
  initialSubject?: string;
  initialMessage?: string;
}

const WHATSAPP_PHONE = "522747411374";

function buildWhatsAppUrl(data: {
  name: string;
  phone?: string;
  email?: string;
  subject: string;
  message: string;
}) {
  const lines = [
    "*Nueva consulta — Agropecuaria Tehuitzingo*",
    `• *Nombre:* ${data.name}`,
    data.phone ? `• *Teléfono/WA:* ${data.phone}` : null,
    data.email ? `• *Correo:* ${data.email}` : null,
    `• *Asunto:* ${data.subject}`,
    `• *Mensaje:* ${data.message}`,
  ].filter(Boolean);

  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
    lines.join("\n"),
  )}`;
}

export function ContactForm({
  initialSubject = "",
  initialMessage = "",
}: ContactFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState(initialMessage);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setSubject(initialSubject);
  }, [initialSubject]);

  useEffect(() => {
    setMessage(initialMessage);
  }, [initialMessage]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const url = buildWhatsAppUrl({
      name: name.trim(),
      phone: phone.trim() || undefined,
      email: email.trim() || undefined,
      subject: subject.trim(),
      message: message.trim(),
    });

    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);

    setName("");
    setPhone("");
    setEmail("");
    setSubject("");
    setMessage("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 text-[var(--text-primary)] shadow-sm sm:p-8"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-sm font-bold text-[var(--text-primary)]"
          >
            Nombre completo *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            minLength={2}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ej. Juan Pérez"
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--brand-klein)] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="mb-1.5 block text-sm font-bold text-[var(--text-primary)]"
          >
            Teléfono / WhatsApp
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Ej. 243 123 4567"
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--brand-klein)] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-sm font-bold text-[var(--text-primary)]"
          >
            Correo electrónico (opcional)
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="correo@ejemplo.com"
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--brand-klein)] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="mb-1.5 block text-sm font-bold text-[var(--text-primary)]"
          >
            Asunto *
          </label>
          <input
            id="contact-subject"
            type="text"
            required
            minLength={2}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Ej. Cotización o disponibilidad"
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--brand-klein)] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-sm font-bold text-[var(--text-primary)]"
        >
          Mensaje *
        </label>
        <textarea
          id="contact-message"
          required
          minLength={10}
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Cuéntanos qué producto buscas, presentación o cantidad..."
          className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--brand-klein)] focus:outline-none"
        />
      </div>

      {sent && (
        <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-4 py-3 text-sm font-medium text-[var(--text-primary)]">
          Se abrió WhatsApp con tu mensaje listo. Solo presiona{" "}
          <strong>Enviar</strong> en la app para completar tu consulta.
        </div>
      )}

      <button
        type="submit"
        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow transition-colors hover:bg-emerald-700 sm:w-auto"
      >
        <FaWhatsapp className="h-4 w-4" />
        <span>Enviar por WhatsApp</span>
      </button>
    </form>
  );
}