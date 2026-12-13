import { useQuery } from "@tanstack/react-query";
import { ApiError } from "@/lib/http";
import { fetchProduct } from "@/services/products";

export function useProduct(id: number) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: ({ signal }) => fetchProduct(id, signal),
    enabled: Number.isInteger(id) && id > 0,
    /* 404 و400 ما بينعادوا: المنتج مش موجود أو الرابط غلط */
    retry: (failureCount, error) =>
      !(error instanceof ApiError && [400, 404].includes(error.status)) &&
      failureCount < 1,
  });
}