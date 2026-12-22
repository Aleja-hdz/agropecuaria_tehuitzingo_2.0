import type { Metadata } from "next";
import { Footer } from "@/app/src/components/Footer";
import { Navbar } from "@/app/src/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Agropecuaria Tehuitzingo",
    template: "%s | Agropecuaria Tehuitzingo",
  },
  description:
    "Alimentos balanceados, medicamentos veterinarios, implementos y accesorios para el campo y mascotas en Tehuitzingo, Puebla.",
};

const themeInitScript = `
  (function() {
    try {
      var saved = localStorage.getItem("agroteh-theme");
      if (saved === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    } catch (e) {}
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body suppressHydrationWarning className="flex min-h-screen flex-col bg-[var(--bg-page)] text-[var(--text-primary)] antialiased">
        <Navbar />
        <main className="flex-1 bg-[var(--bg-page)] text-[var(--text-primary)]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}