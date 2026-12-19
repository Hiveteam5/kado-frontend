import type { DeliverySlot } from "@/types/checkout";

const GAZA_TZ = "Asia/Gaza";
export const MAX_DAYS_AHEAD = 30;

/** ساعات الفترات من تصميم المصممة (الـ API بيعرف الأسماء بس): لازم الباك يؤكدها */
export const DELIVERY_SLOTS: readonly {
  value: DeliverySlot;
  label: string;
  hours: string;
}[] = [
  { value: "morning", label: "الصبح", hours: "9 – 12" },
  { value: "noon", label: "الظهر", hours: "12 – 3" },
  { value: "evening", label: "المسا", hours: "4 – 7" },
];

// "en-CA" بيعطي الشكل 2026-12-18
const gazaDateFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: GAZA_TZ,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const weekdayFormatter = new Intl.DateTimeFormat("ar", {
  weekday: "long",
  timeZone: "UTC",
});

/** تاريخ اليوم بغزة: "2026-12-18" */
export const gazaToday = (): string => gazaDateFormatter.format(new Date());

/** بنجمع الأيام على التاريخ نفسه (مش على الساعات) عشان تغيير التوقيت الصيفي ما يلخبط */
export function addDays(iso: string, days: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

/** أول يوم مسموح (بكرا) وآخر يوم (بعد 30 يوم) */
export function deliveryWindow(): { min: string; max: string } {
  const today = gazaToday();
  return { min: addDays(today, 1), max: addDays(today, MAX_DAYS_AHEAD) };
}

export function isDeliveryDateValid(iso: string): boolean {
  const { min, max } = deliveryWindow();
  return /^\d{4}-\d{2}-\d{2}$/.test(iso) && iso >= min && iso <= max;
}

export interface QuickDay {
  iso: string;
  label: string; // "بكرا" أو اسم اليوم
  day: number; // رقم اليوم بالشهر
}

/** بكرا + 3 أيام بعده */
export function quickDays(): QuickDay[] {
  const today = gazaToday();
  return [1, 2, 3, 4].map((offset) => {
    const iso = addDays(today, offset);
    return {
      iso,
      label:
        offset === 1
          ? "بكرا"
          : weekdayFormatter.format(new Date(`${iso}T00:00:00Z`)),
      day: Number(iso.slice(8, 10)),
    };
  });
}

/** "2026-12-25" → "25/12" */
export const formatShortDate = (iso: string): string =>
  `${Number(iso.slice(8, 10))}/${Number(iso.slice(5, 7))}`;

/** "بكرا · 12 – 3" أو "25/12 · 4 – 7" أو "أقرب وقت" */
export function describeDelivery(
  date: string | null,
  slot: DeliverySlot | null,
): string {
  const slotInfo = DELIVERY_SLOTS.find((s) => s.value === slot);

  let dayText = "أقرب وقت";
  if (date !== null) {
    dayText =
      date === addDays(gazaToday(), 1) ? "بكرا" : formatShortDate(date);
  }

  return slotInfo ? `${dayText} · ${slotInfo.hours}` : dayText;
}