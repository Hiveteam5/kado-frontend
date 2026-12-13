import { createContext } from "react";
import type { CartLine } from "@/types/cart";

export const MAX_LINES = 50; // حد الـ API
export const MAX_QUANTITY = 99; // حد الـ API

export interface AddToCartInput {
  productId: number;
  name: string;
  quantity: number;
  note: string;
}

export interface CartContextValue {
  lines: CartLine[];
  /** مجموع القطع (للعدّاد بالهيدر) */
  itemCount: number;
  /** بترجع false لو السلة وصلت الحد الأقصى */
  addItem: (input: AddToCartInput) => boolean;
  setQuantity: (id: string, quantity: number) => void;
  removeLine: (id: string) => void;
  clear: () => void;
}

export const CartContext = createContext<CartContextValue | null>(null);