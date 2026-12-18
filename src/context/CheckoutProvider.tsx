import { useCallback, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { DeliveryChoice, GiftOptions } from "@/types/checkout";
import {
  CheckoutContext,
  INITIAL_CHECKOUT,
  SLOT_VALUES,
  type CheckoutContextValue,
  type CheckoutState,
} from "./checkout-context";

const STORAGE_KEY = "kado-checkout";

function isCheckoutState(value: unknown): value is CheckoutState {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  const d = v.delivery as Record<string, unknown> | undefined;
  const g = v.gift as Record<string, unknown> | undefined;

  return (
    (v.recipientId === null || Number.isInteger(v.recipientId)) &&
    typeof d === "object" &&
    d !== null &&
    (d.date === null || typeof d.date === "string") &&
    (d.slot === null || SLOT_VALUES.includes(d.slot as never)) &&
    typeof g === "object" &&
    g !== null &&
    typeof g.message === "string" &&
    typeof g.isAnonymous === "boolean" &&
    typeof g.isSurprise === "boolean"
  );
}

// التخزين ممكن يفشل، فالصفحة لازم تشتغل بدونه
function loadState(): CheckoutState {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_CHECKOUT;
    const parsed: unknown = JSON.parse(raw);
    return isCheckoutState(parsed) ? parsed : INITIAL_CHECKOUT;
  } catch {
    return INITIAL_CHECKOUT;
  }
}

export function CheckoutProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CheckoutState>(loadState);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // نتجاهل: الاختيارات بتضل بالذاكرة
    }
  }, [state]);

  const setRecipientId = useCallback(
    (recipientId: number | null) =>
      setState((prev) => ({ ...prev, recipientId })),
    [],
  );

  const setDelivery = useCallback(
    (delivery: DeliveryChoice) => setState((prev) => ({ ...prev, delivery })),
    [],
  );

  const setGift = useCallback(
    (gift: GiftOptions) => setState((prev) => ({ ...prev, gift })),
    [],
  );

  const reset = useCallback(() => setState(INITIAL_CHECKOUT), []);

  const value = useMemo<CheckoutContextValue>(
    () => ({ ...state, setRecipientId, setDelivery, setGift, reset }),
    [state, setRecipientId, setDelivery, setGift, reset],
  );

  return (
    <CheckoutContext.Provider value={value}>
      {children}
    </CheckoutContext.Provider>
  );
}