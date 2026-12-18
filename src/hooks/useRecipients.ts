import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { fetchRecipients } from "@/services/checkout";

/** المستلمين المحفوظين للزبون الداخل */
export function useRecipients() {
  const { token } = useAuth();

  return useQuery({
    queryKey: ["recipients"],
    queryFn: ({ signal }) => {
      if (!token) throw new Error("لازم تسجّلي دخول");
      return fetchRecipients(token, signal);
    },
    enabled: Boolean(token),
  });
}