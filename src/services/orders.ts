import { apiGet } from "@/lib/http";
import type { OrdersPage } from "@/types/orders";

/** GET /me/checkouts: طلبات الزبونة، الأحدث أول (20 بالصفحة) */
export function fetchMyCheckouts(
  page: number,
  token: string,
  signal?: AbortSignal,
): Promise<OrdersPage> {
  return apiGet<OrdersPage>("/me/checkouts", { page, limit: 20 }, signal, token);
}