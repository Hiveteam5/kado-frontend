/** 50 → "50 ₪"، 12.5 → "12.50 ₪" (نفس شكل ProductCard) */
export function formatPrice(value: number): string {
  return `${Number.isInteger(value) ? value : value.toFixed(2)} ₪`;
}