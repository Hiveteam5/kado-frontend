import { useContext } from "react";
import { CheckoutContext } from "@/context/checkout-context";

export function useCheckout() {
  const ctx = useContext(CheckoutContext);
  if (!ctx) throw new Error("useCheckout لازم يكون جوّا CheckoutProvider");
  return ctx;
}