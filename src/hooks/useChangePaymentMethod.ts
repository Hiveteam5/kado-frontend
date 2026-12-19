import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { changePaymentMethod } from "@/services/payment";

/** بيغيّر طريقة الدفع لنفس الطلب (المبلغ بالعملة الجديدة بيتحسب من السيرفر) */
export function useChangePaymentMethod(code: string) {
  const { token } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (paymentMethod: string) => {
      if (!token) throw new Error("لازم تسجّلي دخول");
      return changePaymentMethod(code, paymentMethod, token);
    },
    onSuccess: (order) => queryClient.setQueryData(["checkout", code], order),
  });
}