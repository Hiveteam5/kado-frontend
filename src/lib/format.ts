/** 50 → "50 ₪"، 12.5 → "12.50 ₪" (نفس شكل ProductCard) */
export function formatPrice(value: number): string {
  return `${Number.isInteger(value) ? value : value.toFixed(2)} ₪`;
}

/** مبلغ جاي من الـ API كنص ("50.00") مع عملته: "50.00 USD" */
export function formatMoney(amount: string, currency: string): string {
  return `${amount} ${currency}`;
}

const DATE_TIME = new Intl.DateTimeFormat("ar", {
  numberingSystem: "latn",
  dateStyle: "medium",
  timeStyle: "short",
});

/** "2026-12-22T08:39:00Z" → "22 ديسمبر 2026، 10:39 ص" (بتوقيت جهاز المستخدم) */
export function formatDateTime(iso: string): string {
  return DATE_TIME.format(new Date(iso));
}