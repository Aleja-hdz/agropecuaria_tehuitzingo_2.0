import { Suspense } from "react";
import { HomeDataSection } from "@/app/src/components/HomeDataSection";

function HomeFallback() {
  return (
    <div className="mx-auto max-w-7xl space-y-10 bg-[var(--bg-page)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="h-[380px] animate-pulse rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] sm:h-[420px]" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-48 animate-pulse rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
          />
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<HomeFallback />}>
      <HomeDataSection />
    </Suspense>
  );
}