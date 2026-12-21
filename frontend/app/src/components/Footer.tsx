import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 text-sm sm:px-6 md:grid-cols-3 lg:px-8">
        <div className="space-y-2">
          <p className="text-base font-bold text-[var(--text-primary)]">
            Agropecuaria Tehuitzingo
          </p>
          <p className="leading-relaxed text-[var(--text-muted)]">
            Alimentos balanceados, medicamentos veterinarios, implementos y
            accesorios en Tehuitzingo, Puebla.
          </p>
        </div>

        <div className="space-y-2">
          <p className="font-bold text-[var(--text-primary)]">Explorar</p>
          <ul className="space-y-1.5">
            <li>
              <Link
                href="/productos"
                className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-papaya)]"
              >
                Catálogo de productos
              </Link>
            </li>
            <li>
              <Link
                href="/categorias"
                className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-papaya)]"
              >
                Categorías
              </Link>
            </li>
            <li>
              <Link
                href="/marcas"
                className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-papaya)]"
              >
                Marcas
              </Link>
            </li>
            <li>
              <Link
                href="/servicios"
                className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-papaya)]"
              >
                Servicios
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-2">
          <p className="font-bold text-[var(--text-primary)]">Atención</p>
          <p className="text-[var(--text-muted)]">
            Tehuitzingo, Puebla, México
          </p>
          <Link
            href="/contacto"
            className="inline-block font-bold text-[var(--accent-papaya)] transition-colors hover:text-[var(--accent-papaya-hover)] hover:underline"
          >
            Enviar consulta o cotización →
          </Link>
        </div>
      </div>

      <div className="border-t border-[var(--border-subtle)] bg-[var(--brand-klein)] py-4 text-center text-xs font-medium text-white">
        &copy; 2026 || Agropecuaria Tehuitzingo
      </div>
    </footer>
  );
}