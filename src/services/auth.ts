import { apiGet } from "@/lib/http";
import type { Me } from "@/types/auth";

/** أول استدعاء بعد الدخول بيعمل حساب كادو للزبون */
export function fetchMe(token: string, signal?: AbortSignal): Promise<Me> {
  return apiGet<Me>("/me", {}, signal, token);
}