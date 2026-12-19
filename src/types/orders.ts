import type { CheckoutStatus, OrderPartStatus } from "@/types/payment";

/** سطر من GET /me/checkouts */
export interface OrderListItem {
  tracking_code: string;
  status: CheckoutStatus;
  created_at: string;
  recipient_name: string;
  total_due: string;
  currency: string;
  orders: { shop_name: string; status: OrderPartStatus }[];
}

export interface OrdersPage {
  items: OrderListItem[];
  page: number;
  limit: number;
  total: number;
}