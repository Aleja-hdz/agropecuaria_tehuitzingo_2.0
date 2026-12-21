export default function ProductosLoading() {
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <div className="space-y-2">
        <div className="h-8 w-64 animate-pulse rounded-lg bg-zinc-200" />
        <div className="h-4 w-48 animate-pulse rounded bg-zinc-200" />
      </div>

      <div className="h-36 animate-pulse rounded-2xl border border-zinc-200 bg-white" />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div
            key={idx}
            className="overflow-hidden rounded-xl border border-zinc-200 bg-white"
          >
            <div className="aspect-square w-full animate-pulse bg-zinc-200" />
            <div className="space-y-2 p-4">
              <div className="h-3 w-24 animate-pulse rounded bg-zinc-200" />
              <div className="h-5 w-3/4 animate-pulse rounded bg-zinc-200" />
              <div className="h-4 w-1/2 animate-pulse rounded bg-zinc-200" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}