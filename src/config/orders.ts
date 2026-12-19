import type { CheckoutStatus } from "@/types/payment";

/** مراحل الطلب بالترتيب (حسب جدول التتبع بالـ API) */
export const ORDER_STEPS = [
  "تم الطلب",
  "تأكيد الدفع",
  "المتجر بيجهّز",
  "بالطريق",
  "وصلت",
] as const;

/** أعمدة جدول الطلبات: الطلب | التاريخ | المبلغ | الحالة */
export const ORDER_GRID =
  "md:grid-cols-[minmax(0,1fr)_7rem_8.5rem_9.5rem] md:items-center";

/** نص حالة الدفع بصفحة التفاصيل */
export const PAYMENT_STATUS_LABEL: Record<CheckoutStatus, string> = {
  awaiting_payment: "بانتظار الدفع",
  payment_review: "قيد المراجعة",
  paid: "مؤكد",
  expired: "انتهى الوقت",
  cancelled: "ملغي",
};