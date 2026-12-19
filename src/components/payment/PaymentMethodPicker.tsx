import { Wallet } from "lucide-react";
import { CheckoutSection } from "@/components/checkout/CheckoutSection";
import { currencyName } from "@/config/currencies";
import { cn } from "@/lib/utils";
import type { PaymentMethod } from "@/types/payment";

interface PaymentMethodPickerProps {
  methods: PaymentMethod[];
  /** null = لسا ما اختارت (الطلب ما انعمل) */
  selectedCode: string | null;
  /** عم نبعت للسيرفر */
  disabled: boolean;
  onSelect: (code: string) => void;
}

export function PaymentMethodPicker({
  methods,
  selectedCode,
  disabled,
  onSelect,
}: PaymentMethodPickerProps) {
  return (
    <CheckoutSection title="اختار طريقة الدفع">
      {selectedCode === null && (
        <p className="text-sm text-soft">
          لما تختاري طريقة بنثبّت طلبك وبنعطيكي تفاصيل التحويل.
        </p>
      )}

      <div
        role="radiogroup"
        aria-label="طرق الدفع"
        className="grid gap-3 sm:grid-cols-2"
      >
        {methods.map((method) => {
          const checked = method.code === selectedCode;

          return (
            <label
              key={method.code}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-2xl border-2 p-4 transition-colors has-focus-visible:ring-2 has-focus-visible:ring-ribbon/40",
                checked
                  ? "border-ribbon bg-mist"
                  : "border-line hover:border-ribbon/50",
                disabled && "cursor-wait opacity-60",
              )}
            >
              <input
                type="radio"
                name="payment-method"
                checked={checked}
                disabled={disabled}
                onChange={() => onSelect(method.code)}
                className="sr-only"
              />

              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blush text-ribbon">
                <Wallet className="size-5" strokeWidth={2} aria-hidden="true" />
              </span>

              <span className="min-w-0 flex-1">
                <span className="block font-bold text-cocoa">{method.name}</span>
                <span className="block text-sm text-soft">
                  الدفع بـ{currencyName(method.currency)}
                </span>
              </span>

              <span
                aria-hidden="true"
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-full border-2",
                  checked ? "border-ribbon" : "border-line",
                )}
              >
                {checked && <span className="size-2.5 rounded-full bg-ribbon" />}
              </span>
            </label>
          );
        })}
      </div>
    </CheckoutSection>
  );
}