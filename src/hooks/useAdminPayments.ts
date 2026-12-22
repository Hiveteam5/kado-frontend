import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { fetchAdminPayments, reviewPayment } from "@/services/admin";
import type { PaymentReview } from "@/types/admin";

const KEY = ["admin-payments"];

/** دفعات بانتظار المراجعة. روابط الإثبات بتنتهي بعد 15 دقيقة، فبنجدّد القائمة كل 10 */
export function useAdminPayments() {
  const { token } = useAuth();

  return useQuery({
    queryKey: KEY,
    queryFn: ({ signal }) => {
      if (!token) throw new Error("لازم تسجّلي دخول");
      return fetchAdminPayments(token, signal);
    },
    enabled: Boolean(token),
    staleTime: 0,
    refetchInterval: 10 * 60 * 1000,
  });
}

/** قبول أو رفض. بنعيد تحميل القائمة بكل الأحوال (حتى لو NOT_PENDING) */
export function useReviewPayment() {
  const { token } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (vars: { id: number; review: PaymentReview }) => {
      if (!token) throw new Error("لازم تسجّلي دخول");
      return reviewPayment(vars.id, vars.review, token);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: KEY }),
  });
}