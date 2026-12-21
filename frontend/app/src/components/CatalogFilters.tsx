"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import type { Brand, Category, Species } from "@/app/src/types/catalog";

interface CatalogFiltersProps {
  categories: Category[];
  brands: Brand[];
  species: Species[];
}

export function CatalogFilters({
  categories,
  brands,
  species,
}: CatalogFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const urlSearch = searchParams.get("search") ?? "";
  const [searchValue, setSearchValue] = useState(urlSearch);

  useEffect(() => {
    setSearchValue(urlSearch);
  }, [urlSearch]);

  const currentCategory = searchParams.get("category") ?? "";
  const currentBrand = searchParams.get("brand") ?? "";
  const currentSpecies = searchParams.get("species") ?? "";
  const currentSort = searchParams.get("sort") ?? "newest";

  function updateQuery(updates: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(updates).forEach(([key, val]) => {
      if (!val || val.trim() === "") {
        params.delete(key);
      } else {
        params.set(key, val.trim());
      }
    });

    if (!("page" in updates)) {
      params.delete("page");
    }

    const queryString = params.toString();
    const targetUrl = queryString ? `/productos?${queryString}` : "/productos";

    startTransition(() => {
      router.push(targetUrl);
    });
  }

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    updateQuery({ search: searchValue });
  }

  function handleReset() {
    setSearchValue("");
    startTransition(() => {
      router.push("/productos");
    });
  }

  const hasActiveFilters = Boolean(
    searchParams.get("search") ||
      currentCategory ||
      currentBrand ||
      currentSpecies ||
      (currentSort && currentSort !== "newest"),
  );

  return (
    <div className="space-y-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 text-[var(--text-primary)] shadow-sm sm:p-6">
      <form
        onSubmit={handleSearchSubmit}
        className="flex flex-col gap-2 sm:flex-row"
      >
        <input
          type="text"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          placeholder="Buscar por nombre o SKU (ej. AT-000001, Amoxirol, Voladero)..."
          className="flex-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--brand-klein)] focus:outline-none"
        />
        <div className="flex gap-2">
          <button
            type="submit"
            className="cursor-pointer rounded-lg bg-[var(--brand-klein)] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[var(--brand-klein-hover)]"
          >
            Buscar
          </button>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleReset}
              className="cursor-pointer rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-papaya)]"
            >
              Limpiar
            </button>
          )}
        </div>
      </form>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label
            htmlFor="filter-category"
            className="mb-1 block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]"
          >
            Categoría
          </label>
          <select
            id="filter-category"
            value={currentCategory}
            onChange={(e) => updateQuery({ category: e.target.value || null })}
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm font-medium text-[var(--text-primary)] focus:border-[var(--brand-klein)] focus:outline-none"
          >
            <option value="" className="bg-[var(--bg-elevated)] text-[var(--text-primary)]">
              Todas las categorías
            </option>
            {categories.map((cat) => (
              <option
                key={cat.id}
                value={cat.slug}
                className="bg-[var(--bg-elevated)] text-[var(--text-primary)]"
              >
                {cat.parentId ? `— ${cat.name}` : cat.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-species"
            className="mb-1 block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]"
          >
            Especie
          </label>
          <select
            id="filter-species"
            value={currentSpecies}
            onChange={(e) => updateQuery({ species: e.target.value || null })}
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm font-medium text-[var(--text-primary)] focus:border-[var(--brand-klein)] focus:outline-none"
          >
            <option value="" className="bg-[var(--bg-elevated)] text-[var(--text-primary)]">
              Todas las especies
            </option>
            {species.map((sp) => (
              <option
                key={sp.id}
                value={sp.slug}
                className="bg-[var(--bg-elevated)] text-[var(--text-primary)]"
              >
                {sp.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-brand"
            className="mb-1 block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]"
          >
            Marca
          </label>
          <select
            id="filter-brand"
            value={currentBrand}
            onChange={(e) => updateQuery({ brand: e.target.value || null })}
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm font-medium text-[var(--text-primary)] focus:border-[var(--brand-klein)] focus:outline-none"
          >
            <option value="" className="bg-[var(--bg-elevated)] text-[var(--text-primary)]">
              Todas las marcas
            </option>
            {brands.map((br) => (
              <option
                key={br.id}
                value={br.slug}
                className="bg-[var(--bg-elevated)] text-[var(--text-primary)]"
              >
                {br.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="filter-sort"
            className="mb-1 block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]"
          >
            Ordenar por
          </label>
          <select
            id="filter-sort"
            value={currentSort}
            onChange={(e) => updateQuery({ sort: e.target.value })}
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm font-medium text-[var(--text-primary)] focus:border-[var(--brand-klein)] focus:outline-none"
          >
            <option value="newest" className="bg-[var(--bg-elevated)] text-[var(--text-primary)]">
              Más recientes
            </option>
            <option value="name_asc" className="bg-[var(--bg-elevated)] text-[var(--text-primary)]">
              Nombre (A–Z)
            </option>
            <option value="name_desc" className="bg-[var(--bg-elevated)] text-[var(--text-primary)]">
              Nombre (Z–A)
            </option>
          </select>
        </div>
      </div>

      {isPending && (
        <p className="text-xs font-bold text-[var(--accent-papaya)]">
          Actualizando catálogo...
        </p>
      )}
    </div>
  );
}