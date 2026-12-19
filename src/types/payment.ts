import type { DeliverySlot } from "@/types/checkout";

export interface PaymentMethod {
  code: string;
  name: string;
  /** عملة الدفع بهالطريقة: EGP، ILS... */
  currency: string;
}

export type CheckoutStatus =
  | "awaiting_payment"
  | "payment_review"
  | "paid"
  | "expired"
  | "cancelled";

export type PaymentAttemptStatus = "pending" | "approved" | "rejected";

export interface LastPayment {
  status: PaymentAttemptStatus;
  rejection_reason: string | null;
  sent_at: string;
}

/** جواب POST /checkouts و PATCH و POST /payments (حقول الدفع) */
export interface Checkout {
  tracking_code: string;
  status: CheckoutStatus;
  /** آخر وقت للدفع (UTC): منعرض عدّاد */
  payment_due_at: string;
  subtotal_ils: string;
  delivery_fee_ils: string;
  service_fee_ils: string;
  discount_ils: string;
  total_ils: string;
  currency: string;
  /** كم شيكل بالعملة: "13.25000000" */
  exchange_rate: string;
  /** المبلغ اللي لازم يتحوّل بعملة الدفع: "2583.75" */
  total_due: string;
  payment_method: {
    code: string;
    name: string;
    instructions: string;
    account_details: string | null;
  };
  last_payment: LastPayment | null;
}

// جسم POST /checkouts
export interface CreateCheckoutInput {
  items: { product_id: number; quantity: number; note?: string }[];
  recipient_id: number;
  gift_message: string | null;
  is_anonymous: boolean;
  is_surprise: boolean;
  delivery_date: string | null;
  delivery_slot: DeliverySlot | null;
  payment_method: string;
}

// "وصلت الدفعة": صورة التحويل + رقم المحوِّل
export interface SubmitPaymentInput {
  proof: File;
  senderPhone: string;
  transactionRef?: string;
}

/* ---------- تفاصيل الطلب (GET /checkouts/:code) ---------- */

/** حالة كل جزء (متجر) بالطلب */
export type OrderPartStatus =
  | "awaiting_payment"
  | "new"
  | "accepted"
  | "preparing"
  | "out_for_delivery"
  | "delivered"
  | "rejected"
  | "cancelled";

/** المستلم كما كان وقت الطلب */
export interface OrderRecipient {
  name: string;
  phone: string;
  area: string;
  address: string;
  landmark: string | null;
}

export interface OrderItem {
  product_id: number;
  name: string;
  unit_price_ils: string;
  quantity: number;
  note: string | null;
}

/** جزء من الطلب: واحد لكل متجر */
export interface OrderPart {
  shop_name: string;
  status: OrderPartStatus;
  subtotal_ils: string;
  items: OrderItem[];
  delivered_at: string | null;
  /** رابط مؤقت (ساعة): ما بنخزّنه */
  delivery_photo_url: string | null;
  can_report_problem: boolean;
}

export interface CheckoutDetails extends Checkout {
  created_at: string;
  recipient: OrderRecipient;
  gift_message: string | null;
  is_anonymous: boolean;
  is_surprise: boolean;
  delivery_date: string | null;
  delivery_slot: DeliverySlot | null;
  orders: OrderPart[];
}