
import type { CartLine, CartQuote, CartQuoteLine } from "@/types/cart";

export interface CartEntry {
  line: CartLine;
  /** undefined = الأسعار لسا ما وصلت لهالسطر */
  quote?: CartQuoteLine;
}

export interface CartGroup {
  key: string;
  /** null = بدون عنوان (لسا بنحمّل) */
  title: string | null;
  entries: CartEntry[];
}

export const UNAVAILABLE_KEY = "unavailable";
const PENDING_KEY = "pending";

/**
 * بنربط كل سطر بسطر الـ quote بنفس الترتيب.
 * لو الـ quote قديم (السلة تغيّرت وبانتظار التحديث) ما بنربط، عشان ما نعرض سعر غلط.
 */
function pairEntries(lines: CartLine[], quote?: CartQuote): CartEntry[] {
  const inSync =
    quote !== undefined &&
    quote.items.length === lines.length &&
    quote.items.every((item, i) => item.product_id === lines[i].productId);

  return lines.map((line, i) => ({
    line,
    quote: inSync ? quote.items[i] : undefined,
  }));
}

/** تجميع حسب المتجر (shop.id)، وغير المتوفرة بمجموعة لحالها بالآخر */
export function groupCartByShop(
  lines: CartLine[],
  quote?: CartQuote,
): CartGroup[] {
  const groups = new Map<string, CartGroup>();
  let unavailable: CartGroup | null = null;

  for (const entry of pairEntries(lines, quote)) {
    const q = entry.quote;

    if (!q) {
      const pending = groups.get(PENDING_KEY) ?? {
        key: PENDING_KEY,
        title: null,
        entries: [],
      };
      pending.entries.push(entry);
      groups.set(PENDING_KEY, pending);
    } else if (!q.is_available || !q.shop) {
      unavailable ??= {
        key: UNAVAILABLE_KEY,
        title: "هدايا ما عاد متوفرة",
        entries: [],
      };
      unavailable.entries.push(entry);
    } else {
      const key = String(q.shop.id);
      const group = groups.get(key) ?? {
        key,
        title: q.shop.name,
        entries: [],
      };
      group.entries.push(entry);
      groups.set(key, group);
    }
  }

  return unavailable
    ? [...groups.values(), unavailable]
    : [...groups.values()];
}