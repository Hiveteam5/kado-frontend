/** Keeps digits only, drops a leading 0, caps at 9 digits. */
export function normalizeLocalPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "").replace(/^0+/, "");
  return digits.slice(0, 9);
}

/** 591234567 -> "59 123 4567" (matches the 59 000 0000 placeholder). */
export function formatLocalPhone(digits: string): string {
  const a = digits.slice(0, 2);
  const b = digits.slice(2, 5);
  const c = digits.slice(5, 9);
  return [a, b, c].filter(Boolean).join(" ");
}

/** Palestinian mobile numbers: 59x (Jawwal) and 56x (Ooredoo), 9 digits. */
export function isValidLocalPhone(digits: string): boolean {
  return /^5[69]\d{7}$/.test(digits);
}