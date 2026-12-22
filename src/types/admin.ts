import type { CheckoutStatus, OrderPartStatus } from "@/types/payment";

/* ───────── المدفوعات (الشاشة 9) ───────── */

/** دفعة قديمة بنفس رقم الحوالة (تحذير: ممكن نفس الحوالة انستخدمت مرتين) */
export interface SameRefPayment {
  tracking_code: string;
  status: string;
  rejection_reason: string | null;
}

/** سطر من GET /admin/payments */
export interface AdminPayment {
  id: number;
  tracking_code: string;
  customer_name: string | null;
  payment_method: { code: string; name: string };
  amount: string;
  currency: string;
  transaction_ref: string | null;
  sender_phone: string;
  /** رابط مؤقت (15 دقيقة): ما منخزّنه، منعيد تحميل القائمة */
  proof_url: string;
  sent_at: string;
  same_ref_payments: SameRefPayment[];
}

export interface AdminPaymentsPage {
  items: AdminPayment[];
  page: number;
  limit: number;
  total: number;
}

/** جسم PATCH /admin/payments/:id */
export type PaymentReview =
  | { status: "approved" }
  | { status: "rejected"; rejection_reason: string };

/* ───────── الطلبات (الشاشة 8) ───────── */

/** الحالات اللي الأدمن بيقدر ينقل الطلب إلها */
export type AdminOrderStatus =
  | "accepted"
  | "preparing"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

/** فلاتر القائمة (النصوص الفاضية = بدون فلتر) */
export interface AdminCheckoutFilters {
  status: string;
  /** يوم واحد بشكل YYYY-MM-DD */
    range: "" | "today" | "7d" | "30d";
  search: string;
}

/** سطر من GET /admin/checkouts */
export interface AdminCheckoutListItem {
  tracking_code: string;
  status: CheckoutStatus;
  created_at: string;
  customer_name: string | null;
  recipient_name: string;
  recipient_area: string;
  delivery_date: string | null;
  delivery_slot: string | null;
  is_anonymous: boolean;
  is_surprise: boolean;
  total_ils: string;
  total_due: string;
  currency: string;
  orders: { shop_name: string; status: OrderPartStatus }[];
}

export interface AdminCheckoutsPage {
  items: AdminCheckoutListItem[];
  page: number;
  limit: number;
  total: number;
}

export interface AdminCheckoutPayment {
  id?: number;
  status: string;
  amount: string;
  currency: string;
  transaction_ref?: string | null;
  /** رابط مؤقت (15 دقيقة) */
  proof_url?: string | null;
  sent_at?: string | null;
  reviewed_by?: { name: string } | string | null;
  reviewed_at?: string | null;
  rejection_reason?: string | null;
}

export interface AdminOrderHistoryEntry {
  status: OrderPartStatus;
  note: string | null;
  changed_by: { name: string; role: string } | null;
  created_at: string;
}

export interface AdminShopOrder {
  id: number;
  shop_name: string;
  status: OrderPartStatus;
  subtotal_ils: string;
  items: {
    product_id: number;
    name: string;
    unit_price_ils: string;
    quantity: number;
    note: string | null;
  }[];
  delivered_at: string | null;
  /** رابط مؤقت (15 دقيقة) */
  delivery_photo_url: string | null;
  history: AdminOrderHistoryEntry[];
}

/** جواب GET /admin/checkouts/:tracking_code */
export interface AdminCheckoutDetails {
  tracking_code: string;
  status: CheckoutStatus;
  created_at: string;
  customer: {
    name: string | null;
    email: string | null;
    phone: string | null;
  };
  recipient: {
    name: string;
    phone: string;
    area: string;
    address: string;
    landmark: string | null;
  };
  gift_message: string | null;
  is_anonymous: boolean;
  is_surprise: boolean;
  delivery_date: string | null;
  delivery_slot: string | null;
  subtotal_ils: string | null;
  delivery_fee_ils: string | null;
  service_fee_ils: string | null;
  discount_ils: string | null;
  total_ils: string;
  currency: string;
  exchange_rate: string | null;
  total_due: string;
  payments: AdminCheckoutPayment[];
  orders: AdminShopOrder[];
}

/** مدخلات PATCH /admin/checkouts/:code/status */
export interface StatusUpdateInput {
  status: AdminOrderStatus;
  /** إجبارية مع delivered */
  photo?: File;
  /** إجبارية مع cancelled (500 حرف) */
  note?: string;
}