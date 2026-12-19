import { CheckoutSection } from "@/components/checkout/CheckoutSection";
import { CopyButton } from "@/components/payment/CopyButton";
import { currencyName } from "@/config/currencies";
import type { Checkout } from "@/types/payment";

interface DetailRowProps {
  label: string;
  value: string;
  /** لو موجود بيظهر زر نسخ لهالقيمة */
  copyValue?: string;
  /** أرقام وحسابات: اتجاه من اليسار */
  ltr?: boolean;
}

function DetailRow({ label, value, copyValue, ltr }: DetailRowProps) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl bg-mist p-4">
      <div className="min-w-0">
        <p className="text-sm text-soft">{label}</p>
        <p
          dir={ltr ? "ltr" : undefined}
          className="break-all text-lg font-bold text-cocoa"
        >
          {value}
        </p>
      </div>
      {copyValue && <CopyButton value={copyValue} label={label} />}
    </div>
  );
}

export function TransferDetails({ checkout }: { checkout: Checkout }) {
  const { payment_method: method, currency } = checkout;
  const isForeign = currency !== "ILS";
  const currencyLabel = currencyName(currency);

  return (
    <CheckoutSection title="حوّل المبلغ">
      <p className="text-sm text-soft">{method.instructions}</p>

      <div className="grid gap-3">
        <DetailRow
          label="المبلغ المطلوب (بالضبط)"
          value={`${checkout.total_due} ${currencyLabel}`}
          copyValue={checkout.total_due}
          ltr={false}
        />

        {isForeign && (
          <DetailRow
            label="سعر الصرف"
            value={`1 شيكل = ${Number(checkout.exchange_rate)} ${currencyLabel}`}
          />
        )}

        {method.account_details && (
          <DetailRow
            label="حوّلي على"
            value={method.account_details}
            copyValue={method.account_details}
            ltr
          />
        )}

        <DetailRow
          label="رقم الطلب"
          value={checkout.tracking_code}
          copyValue={checkout.tracking_code}
          ltr
        />
      </div>
    </CheckoutSection>
  );
}