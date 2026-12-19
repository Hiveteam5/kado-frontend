import { currencyName } from "@/config/currencies";
import { formatPrice } from "@/lib/format";
import type { Checkout } from "@/types/payment";

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="text-soft">{label}</dt>
      <dd className="font-bold text-cocoa">{value}</dd>
    </div>
  );
}

export function PaymentSummary({ checkout }: { checkout: Checkout }) {
  const discount = Number(checkout.discount_ils);
  const isForeign = checkout.currency !== "ILS";

  return (
    <aside className="grid gap-4 rounded-3xl border border-line bg-white p-5 md:p-6">
      <h2 className="font-display text-xl text-ribbon">ملخّص الطلب</h2>

      <dl className="grid gap-3 text-sm">
        <SummaryRow
          label="المنتجات"
          value={formatPrice(Number(checkout.subtotal_ils))}
        />
        <SummaryRow
          label="رسوم الخدمة"
          value={formatPrice(Number(checkout.service_fee_ils))}
        />
        {discount > 0 && (
          <SummaryRow label="الخصم" value={`- ${formatPrice(discount)}`} />
        )}
        <SummaryRow
          label="التوصيل"
          value={formatPrice(Number(checkout.delivery_fee_ils))}
        />
      </dl>

      <div className="flex items-center justify-between border-t border-line pt-4">
        <span className="font-bold text-cocoa">الإجمالي</span>
        <span className="font-display text-2xl text-ribbon">
          {formatPrice(Number(checkout.total_ils))}
        </span>
      </div>

      {isForeign && (
        <div className="rounded-2xl bg-mist p-4 text-sm">
          <p className="text-soft">
            المبلغ اللي بتحوّليه بـ{currencyName(checkout.currency)}
          </p>
          <p className="text-lg font-bold text-cocoa">
            {checkout.total_due} {currencyName(checkout.currency)}
          </p>
        </div>
      )}
    </aside>
  );
}