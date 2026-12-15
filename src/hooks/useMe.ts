import { useQuery } from "@tanstack/react-query";
import { ApiError } from "@/lib/http";
import { fetchMe } from "@/services/auth";

/** الحساب الحالي. بيشتغل بس لما يكون في توكن */
export function useMe(token: string | undefined) {
  return useQuery({
    queryKey: ["me", token],
    queryFn: ({ signal }) => fetchMe(token!, signal),
    enabled: Boolean(token),
    // 401 و403 ما بيتحسّنوا بإعادة المحاولة
    retry: (count, error) =>
      !(error instanceof ApiError && [401, 403].includes(error.status)) &&
      count < 1,
  });
}