"use client";

import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/app/src/components/ThemeToggle";

const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/productos", label: "Productos" },
  { href: "/categorias", label: "Categorías" },
  { href: "/marcas", label: "Marcas" },
  { href: "/servicios", label: "Servicios" },
  { href: "/contacto", label: "Contacto" },
];

function DesktopNavLinks() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navegación principal"
      className="hidden items-center gap-1 md:flex lg:gap-2"
    >
      {NAV_LINKS.map((item) => {
        const isActive =
          item.href === "/"
            ? pathname === "/"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`rounded-lg px-3 py-2 text-sm transition-colors ${
              isActive
                ? "bg-[var(--accent-papaya)] text-white font-semibold"
                : "text-white/90 hover:bg-white/10 hover:text-white"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function MobileNavLinks({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname();

  return (
    <nav
      id="mobile-nav-menu"
      aria-label="Navegación móvil"
      className="border-t border-white/15 bg-[var(--brand-klein)] px-4 pb-4 pt-2 md:hidden"
    >
      <ul className="flex flex-col gap-1">
        {NAV_LINKS.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-[var(--accent-papaya)] text-white"
                    : "text-white/95 hover:bg-white/10"
                }`}
              >
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved =
      typeof window !== "undefined" ? localStorage.getItem("theme") : null;
    const prefersDark =
      typeof document !== "undefined" &&
      (document.documentElement.classList.contains("dark") ||
        document.documentElement.dataset.theme === "dark");

    const darkActive = saved ? saved === "dark" : prefersDark;
    setIsDark(darkActive);
    applyTheme(darkActive);
  }, []);

  function applyTheme(nextDark: boolean) {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    root.classList.toggle("dark", nextDark);
    root.dataset.theme = nextDark ? "dark" : "light";
    localStorage.setItem("theme", nextDark ? "dark" : "light");
  }

  function handleToggleTheme() {
    setIsDark((prev) => {
      const next = !prev;
      applyTheme(next);
      return next;
    });
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/15 bg-[var(--brand-klein)] text-white shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex min-w-0 items-center gap-2.5 focus:outline-none"
        >
          <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-[var(--accent-papaya)] bg-white">
            <Image
              src="/Logo.png"
              alt="Logo Agropecuaria Tehuitzingo"
              fill
              sizes="40px"
              className="object-contain p-0.5"
              priority
            />
          </span>
          <span className="leading-tight">
            <span className="block truncate text-sm font-bold tracking-tight text-white sm:text-base">
              Agropecuaria
            </span>
            <span className="block truncate text-xs text-[var(--accent-papaya)] sm:text-sm">
              Tehuitzingo
            </span>
          </span>
        </Link>

        <Suspense
          fallback={
            <nav
              aria-label="Navegación principal"
              className="hidden items-center gap-1 md:flex lg:gap-2"
            >
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-3 py-2 text-sm text-white/90 hover:bg-white/10 hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          }
        >
          <DesktopNavLinks />
        </Suspense>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle isDark={isDark} onToggle={handleToggleTheme} />

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white transition-colors hover:bg-[var(--accent-papaya)] md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <Suspense
          fallback={
            <nav
              id="mobile-nav-menu"
              aria-label="Navegación móvil"
              className="border-t border-white/15 bg-[var(--brand-klein)] px-4 pb-4 pt-2 md:hidden"
            >
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-white/95 hover:bg-white/10"
                    >
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          }
        >
          <MobileNavLinks onNavigate={() => setMenuOpen(false)} />
        </Suspense>
      )}
    </header>
  );
}