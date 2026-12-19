import { useInfiniteQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { fetchMyCheckouts } from "@/services/orders";

/** قائمة الطلبات بصفحات (زر "عرض المزيد") */
export function useMyOrders() {
  const { token } = useAuth();

  return useInfiniteQuery({
    queryKey: ["my-checkouts"],
    queryFn: ({ pageParam, signal }) => {
      if (!token) throw new Error("لازم تسجّلي دخول");
      return fetchMyCheckouts(pageParam, token, signal);
    },
    initialPageParam: 1,
    getNextPageParam: (last) =>
      last.page * last.limit < last.total ? last.page + 1 : undefined,
    enabled: Boolean(token),
  });
}