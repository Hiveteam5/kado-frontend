import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { createCheckout } from "@/services/payment";
import type { CreateCheckoutInput } from "@/types/payment";

/** بيعمل الطلب وبيخزّنه بالكاش تحت ["checkout", code] */
export function useCreateCheckout() {
  const { token } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: CreateCheckoutInput) => {
      if (!token) throw new Error("لازم تسجّلي دخول");
      return createCheckout(input, token);
    },
    onSuccess: (order) =>
      queryClient.setQueryData(["checkout", order.tracking_code], order),
  });
}