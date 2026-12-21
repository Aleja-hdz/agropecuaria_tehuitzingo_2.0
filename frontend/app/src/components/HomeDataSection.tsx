import { HomeShowcase } from "@/app/src/components/HomeShowcase";
import {
  getCategories,
  getProducts,
  getSpecies,
} from "@/app/src/lib/api";

export async function HomeDataSection() {
  const [productsRes, categories, species] = await Promise.all([
    getProducts({ page: 1, limit: 8, sort: "newest" }).catch(() => ({
      data: [],
      meta: { total: 0, page: 1, limit: 8, totalPages: 0 },
    })),
    getCategories().catch(() => []),
    getSpecies().catch(() => []),
  ]);

  return (
    <HomeShowcase
      products={productsRes.data}
      totalProducts={productsRes.meta.total}
      categories={categories}
      species={species}
    />
  );
}