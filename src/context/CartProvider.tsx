import { useCallback, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { CartLine } from "@/types/cart";
import {
  CartContext,
  MAX_LINES,
  MAX_QUANTITY,
  type AddToCartInput,
  type CartContextValue,
} from "./cart-context";

const STORAGE_KEY = "kado-cart";

const clampQuantity = (n: number) =>
  Math.min(MAX_QUANTITY, Math.max(1, Math.floor(n)));

function isCartLine(value: unknown): value is CartLine {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.id === "string" &&
    Number.isInteger(v.productId) &&
    (v.productId as number) >= 1 &&
    Number.isInteger(v.quantity) &&
    (v.quantity as number) >= 1 &&
    (v.quantity as number) <= MAX_QUANTITY &&
    typeof v.note === "string" &&
    typeof v.name === "string"
  );
}

// التخزين ممكن يفشل (وضع خاص، تخزين ممنوع)، فالسلة لازم تشتغل بدونه
function loadLines(): CartLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter(isCartLine).slice(0, MAX_LINES)
      : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(loadLines);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // نتجاهل: السلة بتضل شغالة بالذاكرة
    }
  }, [lines]);

  const addItem = useCallback(
    ({ productId, name, quantity, note }: AddToCartInput) => {
      const cleanNote = note.trim();
      const existing = lines.find(
        (l) => l.productId === productId && l.note === cleanNote,
      );

      // نفس المنتج ونفس الملاحظة: بنزيد الكمية على نفس السطر
      if (existing) {
        setLines(
          lines.map((l) =>
            l.id === existing.id
              ? { ...l, quantity: clampQuantity(l.quantity + quantity) }
              : l,
          ),
        );
        return true;
      }

      if (lines.length >= MAX_LINES) return false;

      setLines([
        ...lines,
        {
          id: crypto.randomUUID(),
          productId,
          name,
          note: cleanNote,
          quantity: clampQuantity(quantity),
        },
      ]);
      return true;
    },
    [lines],
  );

  const setQuantity = useCallback((id: string, quantity: number) => {
    setLines((prev) =>
      prev.map((l) =>
        l.id === id ? { ...l, quantity: clampQuantity(quantity) } : l,
      ),
    );
  }, []);

  const removeLine = useCallback((id: string) => {
    setLines((prev) => prev.filter((l) => l.id !== id));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      itemCount: lines.reduce((sum, l) => sum + l.quantity, 0),
      addItem,
      setQuantity,
      removeLine,
      clear,
    }),
    [lines, addItem, setQuantity, removeLine, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}