import type { OrderListItem } from "@/types/orders";
import type { CheckoutStatus, OrderPartStatus } from "@/types/payment";

export type OrderTab = "current" | "past" | "cancelled";
export type StatusTone = "amber" | "blush" | "rose" | "green" | "gray";

/** رقم الخطوة (1–5) لكل حالة جزء، و null لو الجزء انلغى (حسب جدول الـ API) */
export const PART_STEP: Record<OrderPartStatus, number | null> = {
  awaiting_payment: 1,
  new: 2,
  accepted: 2,
  preparing: 3,
  out_for_delivery: 4,
  delivered: 5,
  rejected: null,
  cancelled: null,
};

export interface OrderSummary {
  label: string;
  tone: StatusTone;
  tab: OrderTab;
}

const STEP_SUMMARY: Record<number, Omit<OrderSummary, "tab">> = {
  2: { label: "تم تأكيد الدفع", tone: "blush" },
  3: { label: "قيد التجهيز", tone: "blush" },
  4: { label: "بالطريق", tone: "rose" },
  5: { label: "وصلت", tone: "green" },
};

/** حالة الطلب للعرض: بتتحدد من حالة الدفع، وبعد الدفع من أقل جزء تقدّماً */
export function summarizeOrder(
  status: CheckoutStatus,
  parts: { status: OrderPartStatus }[],
): OrderSummary {
  if (status === "awaiting_payment") {
    return { label: "بانتظار الدفع", tone: "amber", tab: "current" };
  }
  if (status === "payment_review") {
    return { label: "بانتظار تأكيد الدفع", tone: "amber", tab: "current" };
  }
  if (status === "expired") {
    return { label: "انتهى وقت الدفع", tone: "gray", tab: "cancelled" };
  }
  if (status === "cancelled") {
    return { label: "ملغي", tone: "gray", tab: "cancelled" };
  }

  const steps = parts
    .map((part) => PART_STEP[part.status])
    .filter((step): step is number => step !== null);

  if (steps.length === 0) {
    return { label: "ملغي", tone: "gray", tab: "cancelled" };
  }

  const step = Math.max(2, Math.min(...steps));
  return { ...STEP_SUMMARY[step], tab: step === 5 ? "past" : "current" };
}

/** الرابط واسم الإجراء بآخر كل سطر */
export function orderAction(item: OrderListItem): { label: string; to: string } {
  if (item.status === "awaiting_payment") {
    return { label: "ارفع الإثبات", to: `/checkout/payment/${item.tracking_code}` };
  }
  const { tab } = summarizeOrder(item.status, item.orders);
  return {
    label: tab === "current" ? "تتبع الطلب" : "تفاصيل الطلب",
    to: `/orders/${item.tracking_code}`,
  };
}

/** "ورد غزة" أو "3 متاجر" */
export function shopsLabel(parts: { shop_name: string }[]): string {
  if (parts.length === 1) return parts[0].shop_name;
  return `${parts.length} متاجر`;
}