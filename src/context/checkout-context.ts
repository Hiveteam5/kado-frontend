import { createContext } from "react";
import type {
  DeliveryChoice,
  DeliverySlot,
  GiftOptions,
} from "@/types/checkout";

export interface CheckoutState {
  recipientId: number | null;
  delivery: DeliveryChoice;
  gift: GiftOptions;
}

export const SLOT_VALUES: readonly DeliverySlot[] = [
  "morning",
  "noon",
  "evening",
];

export const INITIAL_CHECKOUT: CheckoutState = {
  recipientId: null,
  delivery: { date: null, slot: null },
  gift: { message: "", isAnonymous: false, isSurprise: false },
};

export interface CheckoutContextValue extends CheckoutState {
  setRecipientId: (id: number | null) => void;
  setDelivery: (delivery: DeliveryChoice) => void;
  setGift: (gift: GiftOptions) => void;
  /** بنفضّيه بعد ما ينعمل الطلب */
  reset: () => void;
}

export const CheckoutContext = createContext<CheckoutContextValue | null>(null);