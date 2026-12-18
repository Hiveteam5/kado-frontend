import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "@/services/products";

/**
 * منتجات من نفس القسم لقسم "ممكن يعجبك كمان".
 * بدون endpoint جديد: GET /products?category=<id>&limit=5 (نطلب 5 عشان نستبعد المنتج الحالي ونضل 4).
 */
export function useRelatedProducts(categoryId: number, excludeId: number) {
  return useQuery({
    queryKey: ["related-products", categoryId],
    queryFn: ({ signal }) =>
      fetchProducts({ category: categoryId, page: 1, limit: 5 }, signal),
    select: (data) =>
      data.items.filter((product) => product.id !== excludeId).slice(0, 4),
    staleTime: 5 * 60 * 1000,
  });
}