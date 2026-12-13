import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { ApiError } from "@/lib/http";
import { fetchCartQuote } from "@/services/cart";
import type { CartLine } from "@/types/cart";

/** عروض الأسعار للسلة. بتنعاد تلقائياً لما تتغير المنتجات أو الكميات */
export function useCartQuote(lines: CartLine[]) {
  // الملاحظة ما بتأثر على السعر، فما بندخلها بالمفتاح
  const key = lines.map((l) => [l.productId, l.quantity]);

  return useQuery({
    queryKey: ["cart-quote", key],
    queryFn: ({ signal }) => fetchCartQuote(lines, signal),
    enabled: lines.length > 0,
    // نخلي الأرقام القديمة ظاهرة لحد ما توصل الجديدة (بدون وميض)
    placeholderData: keepPreviousData,
    retry: (count, error) =>
      !(error instanceof ApiError && error.status === 400) && count < 1,
  });
}