import Link from "next/link";

export default function ProductNotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <h1 className="text-2xl font-bold text-zinc-900">
        Producto no encontrado
      </h1>
      <p className="mt-2 text-sm text-zinc-600">
        Es posible que el enlace haya cambiado o que el producto ya no esté
        disponible en el catálogo.
      </p>
      <Link
        href="/productos"
        className="mt-6 inline-block rounded-xl bg-emerald-700 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-800"
      >
        Ir al catálogo de productos
      </Link>
    </div>
  );
}