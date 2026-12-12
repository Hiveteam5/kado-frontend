import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query";
import { fetchProducts, type ProductsQuery } from "@/services/products";

export const PRODUCTS_PAGE_SIZE = 8;

export type ProductsFilters = Omit<ProductsQuery, "page" | "limit">;

export function useProducts(filters: ProductsFilters) {
  return useInfiniteQuery({
    queryKey: ["products", filters],
    queryFn: ({ pageParam, signal }) =>
      fetchProducts(
        { ...filters, page: pageParam, limit: PRODUCTS_PAGE_SIZE },
        signal,
      ),
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.page * last.limit < last.total ? last.page + 1 : undefined,
    /* بيبقي النتائج القديمة ظاهرة لحد ما توصل الجديدة، فما بيومض الشاشة */
    placeholderData: keepPreviousData,
    select: (data) => ({
      products: data.pages.flatMap((page) => page.items),
      total: data.pages[0]?.total ?? 0,
    }),
  });
}