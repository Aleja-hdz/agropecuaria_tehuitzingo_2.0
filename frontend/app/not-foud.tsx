import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <h1 className="text-2xl font-bold text-zinc-900">Página no encontrada</h1>
      <p className="mt-2 text-sm text-zinc-600">
        La ruta que buscas no existe o fue movida.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-xl bg-emerald-700 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-800"
      >
        Volver al inicio
      </Link>
    </div>
  );
}