import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { fetchCheckout } from "@/services/payment";

/** حالة طلب بالـ tracking_code (بيشتغل بس لما يكون في دخول وكود) */
export function useCheckoutOrder(code: string | undefined) {
  const { token } = useAuth();

  return useQuery({
    queryKey: ["checkout", code],
    queryFn: ({ signal }) => {
      if (!token || !code) throw new Error("لازم تسجّلي دخول");
      return fetchCheckout(code, token, signal);
    },
    enabled: Boolean(token && code),
  });
}