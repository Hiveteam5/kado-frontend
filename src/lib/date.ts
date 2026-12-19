const GAZA_TZ = "Asia/Gaza";

// "ar-u-nu-latn": أسماء الشهور بالعربي مع أرقام لاتينية (زي باقي الموقع)
const dateFormatter = new Intl.DateTimeFormat("ar-u-nu-latn", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: GAZA_TZ,
});

const timeFormatter = new Intl.DateTimeFormat("ar-u-nu-latn", {
  hour: "numeric",
  minute: "2-digit",
  timeZone: GAZA_TZ,
});

/** "2026-12-16T10:00:00Z" → "16 ديسمبر 2026" (بتوقيت غزة) */
export const formatOrderDate = (iso: string): string =>
  dateFormatter.format(new Date(iso));

/** "2026-12-16T10:00:00Z" → "12:00 م" */
export const formatOrderTime = (iso: string): string =>
  timeFormatter.format(new Date(iso));