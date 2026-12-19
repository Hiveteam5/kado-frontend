import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { fetchCheckoutDetails } from "@/services/payment";

/** تفاصيل الطلب بالـ tracking_code (مفتاح منفصل عن كاش صفحة الدفع) */
export function useCheckoutDetails(code: string | undefined) {
  const { token } = useAuth();

  return useQuery({
    queryKey: ["checkout-details", code],
    queryFn: ({ signal }) => {
      if (!token || !code) throw new Error("لازم تسجّلي دخول");
      return fetchCheckoutDetails(code, token, signal);
    },
    enabled: Boolean(token && code),
  });
}