export interface Category {
  id: string;
  name: string;
  slug: string;
  parentId: string | null;
  children?: Category[];
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
}

export interface Species {
  id: string;
  name: string;
  slug: string;
}

export interface ProductImage {
  id: string;
  provider: string;
  publicId: string;
  url: string;
  format: string;
  width: number;
  height: number;
  isPrimary: boolean;
  sortOrder: number;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  slug: string;
  description: string | null;
  netContentValue: number | null;
  netContentUnit: string | null;
  attributes: Record<string, unknown> | null;
  isActive: boolean;
  isPublished: boolean;
  categoryId: string;
  brandId: string;
  createdAt: string;
  updatedAt: string;
  category: Category;
  brand: Brand;
  species: Species[];
  images: ProductImage[];
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ProductsResponse {
  data: Product[];
  meta: PaginationMeta;
  suggestedQuery?: string | null;
}

export interface ProductQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  brand?: string;
  species?: string;
  sort?: "newest" | "name_asc" | "name_desc";
}