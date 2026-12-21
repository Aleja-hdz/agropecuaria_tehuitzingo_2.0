"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProductImage } from "@/app/src/types/catalog";

interface ProductGalleryProps {
  images: ProductImage[];
  productName: string;
}

export function ProductGallery({
  images,
  productName,
}: ProductGalleryProps) {
  const sortedImages = [...images].sort((a, b) => {
    if (a.isPrimary !== b.isPrimary) return a.isPrimary ? -1 : 1;
    return a.sortOrder - b.sortOrder;
  });

  const [selectedId, setSelectedId] = useState<string | null>(
    sortedImages[0]?.id ?? null,
  );

  const activeImage =
    sortedImages.find((img) => img.id === selectedId) ?? sortedImages[0] ?? null;

  return (
    <div className="space-y-4">
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-zinc-200 bg-white">
        {activeImage ? (
          <Image
            src={activeImage.url}
            alt={productName}
            fill
            priority
            loading="eager"
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-contain p-6"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-zinc-400">
            Imagen no disponible
          </div>
        )}
      </div>

      {sortedImages.length > 1 && (
        <div className="flex flex-wrap gap-3">
          {sortedImages.map((img, idx) => {
            const isSelected = activeImage?.id === img.id;
            return (
              <button
                key={img.id}
                type="button"
                onClick={() => setSelectedId(img.id)}
                className={`relative h-20 w-20 overflow-hidden rounded-xl border bg-white p-1.5 transition-all ${
                  isSelected
                    ? "border-emerald-600 ring-2 ring-emerald-600/30"
                    : "border-zinc-200 hover:border-zinc-400"
                }`}
                aria-label={`Ver imagen ${idx + 1} de ${productName}`}
              >
                <Image
                  src={img.url}
                  alt={`${productName} - vista ${idx + 1}`}
                  fill
                  sizes="80px"
                  className="object-contain p-1"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}