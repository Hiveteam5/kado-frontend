import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { submitPayment } from "@/services/payment";
import type { SubmitPaymentInput } from "@/types/payment";

/** "وصلت الدفعة": بعد النجاح الطلب بيصير payment_review */
export function useSubmitPayment(code: string) {
  const { token } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: SubmitPaymentInput) => {
      if (!token) throw new Error("لازم تسجّلي دخول");
      return submitPayment(code, input, token);
    },
    onSuccess: (order) => queryClient.setQueryData(["checkout", code], order),
  });
}