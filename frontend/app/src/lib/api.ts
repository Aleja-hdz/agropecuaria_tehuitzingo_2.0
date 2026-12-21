import type {
  Brand,
  Category,
  Product,
  ProductQueryParams,
  ProductsResponse,
  Species,
} from "../types/catalog";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ??
  "http://localhost:3000/api";

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function apiFetch<T>(
  path: string,
  options?: RequestInit & { next?: { revalidate?: number | false; tags?: string[] } },
): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
  });

  if (!res.ok) {
    const errorText = await res.text().catch(() => "Error en la petición");
    throw new ApiError(res.status, errorText);
  }

  return res.json() as Promise<T>;
}

export function getProducts(params: ProductQueryParams = {}) {
  const searchParams = new URLSearchParams();

  if (params.page) searchParams.set("page", String(params.page));
  if (params.limit) searchParams.set("limit", String(params.limit));
  if (params.search?.trim()) searchParams.set("search", params.search.trim());
  if (params.category?.trim()) searchParams.set("category", params.category.trim());
  if (params.brand?.trim()) searchParams.set("brand", params.brand.trim());
  if (params.species?.trim()) searchParams.set("species", params.species.trim());
  if (params.sort) searchParams.set("sort", params.sort);

  const query = searchParams.toString();
  const suffix = query ? `?${query}` : "";

  return apiFetch<ProductsResponse>(`/products${suffix}`, {
    next: { revalidate: 60 },
  });
}

export function getProductBySlug(slug: string) {
  return apiFetch<Product>(`/products/${encodeURIComponent(slug)}`, {
    next: { revalidate: 60 },
  });
}

export function getCategories() {
  return apiFetch<Category[]>("/categories", {
    next: { revalidate: 300 },
  });
}

export function getBrands() {
  return apiFetch<Brand[]>("/brands", {
    next: { revalidate: 300 },
  });
}

export function getSpecies() {
  return apiFetch<Species[]>("/species", {
    next: { revalidate: 300 },
  });
}

export interface ContactPayload {
  name: string;
  email?: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface ContactResponse {
  ok?: boolean;
  id?: string;
  status?: string;
  message: string;
  receivedAt?: string;
}

export function sendContactMessage(payload: ContactPayload) {
  return apiFetch<ContactResponse>("/contact", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}