import type { StatusTone } from "@/lib/orders";
import type { AdminOrderStatus } from "@/types/admin";
import type { CheckoutStatus, OrderPartStatus } from "@/types/payment";

export const CHECKOUT_LABEL: Record<CheckoutStatus, string> = {
  awaiting_payment: "بانتظار الدفع",
  payment_review: "بانتظار مراجعة الدفع",
  paid: "مدفوع",
  expired: "انتهى وقت الدفع",
  cancelled: "ملغي",
};

export const CHECKOUT_TONE: Record<CheckoutStatus, StatusTone> = {
  awaiting_payment: "amber",
  payment_review: "amber",
  paid: "blush",
  expired: "gray",
  cancelled: "gray",
};

export const PART_LABEL: Record<OrderPartStatus, string> = {
  awaiting_payment: "بانتظار الدفع",
  new: "جديد",
  accepted: "مقبول",
  preparing: "قيد التجهيز",
  out_for_delivery: "بالطريق",
  delivered: "تم التسليم",
  rejected: "مرفوض",
  cancelled: "ملغي",
};

export const PART_TONE: Record<OrderPartStatus, StatusTone> = {
  awaiting_payment: "amber",
  new: "amber",
  accepted: "blush",
  preparing: "blush",
  out_for_delivery: "rose",
  delivered: "green",
  rejected: "gray",
  cancelled: "gray",
};

/** خيارات فلتر الحالة (نفس قيم الـ API) */
export const STATUS_FILTERS: { value: string; label: string }[] = [
  { value: "awaiting_payment", label: "بانتظار الدفع" },
  { value: "payment_review", label: "بانتظار مراجعة الدفع" },
  { value: "paid", label: "مدفوع" },
  { value: "new", label: "جديد" },
  { value: "accepted", label: "مقبول" },
  { value: "preparing", label: "قيد التجهيز" },
  { value: "out_for_delivery", label: "بالطريق" },
  { value: "delivered", label: "تم التسليم" },
  { value: "expired", label: "انتهى وقت الدفع" },
  { value: "cancelled", label: "ملغي" },
];

/** الانتقالات المسموحة لكل جزء (من الـ API): بنقدر نقفز خطوات وما بنرجع لورا */
const NEXT: Record<OrderPartStatus, AdminOrderStatus[]> = {
  awaiting_payment: [],
  new: ["accepted", "preparing", "out_for_delivery", "delivered", "cancelled"],
  accepted: ["preparing", "out_for_delivery", "delivered", "cancelled"],
  preparing: ["out_for_delivery", "delivered", "cancelled"],
  out_for_delivery: ["delivered"],
  delivered: [],
  rejected: [],
  cancelled: [],
};

/**
 * الخطوات المتاحة للطلب كله: بس لو مدفوع، وبالمرحلة الأولى الأجزاء بتتحرك سوا،
 * فبناخد المشترك بين الأجزاء اللي لسا ما خلصت
 */
export function allowedNextStatuses(
  checkoutStatus: CheckoutStatus,
  parts: { status: OrderPartStatus }[],
): AdminOrderStatus[] {
  if (checkoutStatus !== "paid") return [];

  const active = parts.filter((part) => NEXT[part.status].length > 0);
  if (active.length === 0) return [];

  return NEXT[active[0].status].filter((next) =>
    active.every((part) => NEXT[part.status].includes(next)),
  );
}

export const ACTION_LABEL: Record<AdminOrderStatus, string> = {
  accepted: "قبول الطلب",
  preparing: "قيد التجهيز",
  out_for_delivery: "بالطريق للمستلم",
  delivered: "تم التسليم",
  cancelled: "إلغاء الطلب",
};

export const SLOT_LABEL: Record<string, string> = {
  morning: "صباحاً (9–12)",
  noon: "ظهراً (12–3)",
  evening: "مساءً (4–7)",
};

export const PAYMENT_LABEL: Record<string, string> = {
  pending: "بانتظار المراجعة",
  approved: "مقبولة",
  rejected: "مرفوضة",
};

/** "50.00" → "50.00 ₪" */
export const ils = (value: string | null | undefined): string =>
  value == null ? "—" : `${value} ₪`;

const DAY = new Intl.DateTimeFormat("ar", {
  numberingSystem: "latn",
  dateStyle: "medium",
});

/** موعد التوصيل: null = بأقرب وقت */
export function formatDelivery(
  date: string | null,
  slot: string | null,
): string {
  const day = date ? DAY.format(new Date(`${date}T00:00:00`)) : "بأقرب وقت";
  return slot ? `${day} · ${SLOT_LABEL[slot] ?? slot}` : day;
}

/** يوم واحد "2026-12-22" → من 00:00 لحد 00:00 اليوم الجاي (ISO بالثواني) */
export function dayRange(day: string): { from: string; to: string } {
  const start = new Date(`${day}T00:00:00`);
  const end = new Date(start);
  end.setDate(end.getDate() + 1);
  return { from: start.toISOString(), to: end.toISOString() };
}


export type DateRange = "" | "today" | "7d" | "30d";

/** خيارات فلتر الفترة */
export const RANGE_OPTIONS: { value: DateRange; label: string }[] = [
  { value: "", label: "كل الأوقات" },
  { value: "today", label: "اليوم" },
  { value: "7d", label: "آخر 7 أيام" },
  { value: "30d", label: "آخر 30 يوم" },
];

const RANGE_DAYS = { today: 0, "7d": 6, "30d": 29 } as const;

/** الفترة → from/to بصيغة ISO (من 00:00 قبل N يوم لحد 00:00 بكرا) */
export function rangeBounds(
  range: DateRange,
): { from: string; to: string } | null {
  if (range === "") return null;

  const start = new Date();
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - RANGE_DAYS[range]);

  const end = new Date();
  end.setHours(0, 0, 0, 0);
  end.setDate(end.getDate() + 1);

  return { from: start.toISOString(), to: end.toISOString() };
}

/** للجدول: اليوم بسطر والفترة بسطر */
export function deliveryParts(
  date: string | null,
  slot: string | null,
): { day: string; slot: string | null } {
  return {
    day: date ? DAY.format(new Date(`${date}T00:00:00`)) : "بأقرب وقت",
    slot: slot ? (SLOT_LABEL[slot] ?? slot) : null,
  };
}