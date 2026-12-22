const RTF = new Intl.RelativeTimeFormat("ar-u-nu-latn", { numeric: "always" });

/** "2026-12-22T08:39:00Z" → "قبل 3 ساعات" */
export function timeAgo(iso: string): string {
  const minutes = Math.round((new Date(iso).getTime() - Date.now()) / 60_000);
  const abs = Math.abs(minutes);

  if (abs < 60) return RTF.format(minutes, "minute");
  if (abs < 60 * 24) return RTF.format(Math.round(minutes / 60), "hour");
  return RTF.format(Math.round(minutes / (60 * 24)), "day");
}