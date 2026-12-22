import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import {
  fetchAdminCheckout,
  fetchAdminCheckouts,
  updateCheckoutStatus,
} from "@/services/admin";
import type { AdminCheckoutFilters, StatusUpdateInput } from "@/types/admin";

/** قائمة الطلبات: بنخلي الصفحة القديمة ظاهرة لحد ما تيجي الجديدة */
export function useAdminCheckouts(filters: AdminCheckoutFilters, page: number) {
  const { token } = useAuth();

  return useQuery({
    queryKey: ["admin-checkouts", filters, page],
    queryFn: ({ signal }) => {
      if (!token) throw new Error("لازم تسجّلي دخول");
      return fetchAdminCheckouts(filters, page, token, signal);
    },
    enabled: Boolean(token),
    placeholderData: keepPreviousData,
  });
}

/** تفاصيل طلب. روابط الصور بتنتهي بعد 15 دقيقة، فبنجدّد كل 10 */
export function useAdminCheckout(code: string) {
  const { token } = useAuth();

  return useQuery({
    queryKey: ["admin-checkout", code],
    queryFn: ({ signal }) => {
      if (!token) throw new Error("لازم تسجّلي دخول");
      return fetchAdminCheckout(code, token, signal);
    },
    enabled: Boolean(token && code),
    staleTime: 0,
    refetchInterval: 10 * 60 * 1000,
  });
}

/** تغيير الحالة. بنعيد تحميل التفاصيل بكل الأحوال (حتى لو INVALID_STATUS_CHANGE) */
export function useUpdateCheckoutStatus(code: string) {
  const { token } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: StatusUpdateInput) => {
      if (!token) throw new Error("لازم تسجّلي دخول");
      return updateCheckoutStatus(code, input, token);
    },
    onSettled: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ["admin-checkout", code] }),
        queryClient.invalidateQueries({ queryKey: ["admin-checkouts"] }),
      ]),
  });
}