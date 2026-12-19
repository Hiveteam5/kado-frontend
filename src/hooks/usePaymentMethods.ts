import { useQuery } from "@tanstack/react-query";
import { fetchPaymentMethods } from "@/services/payment";

export function usePaymentMethods() {
  return useQuery({
    queryKey: ["payment-methods"],
    queryFn: ({ signal }) => fetchPaymentMethods(signal),
    staleTime: 10 * 60 * 1000,
  });
}