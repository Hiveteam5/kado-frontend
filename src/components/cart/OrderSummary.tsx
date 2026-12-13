
import { formatPrice } from "@/lib/format";
import type { CartQuote } from "@/types/cart";

interface OrderSummaryProps {
  quote?: CartQuote;
  isUpdating: boolean;
  canCheckout: boolean;
  onCheckout: () => void;
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 text-base">
      <dt className="text-soft">{label}</dt>
      <dd className="font-medium text-ribbon">{value}</dd>
    </div>
  );
}

export function OrderSummary({
  quote,
  isUpdating,
  canCheckout,
  onCheckout,
}: OrderSummaryProps) {
  const feeIsSet = quote?.service_fee_ils != null;

  return (
    <section
      aria-label="ملخّص الطلب"
      className="flex flex-col gap-4 rounded-3xl border border-line bg-white p-5"
    >
      <h2 className="font-display text-2xl text-ribbon">ملخّص الطلب</h2>

      <dl className="flex flex-col gap-3">
        <Row
          label="مجموع الهدايا"
          value={quote ? formatPrice(quote.subtotal_ils) : "—"}
        />
        <Row
          label="رسوم الخدمة"
          value={
            !quote
              ? "—"
              : feeIsSet
                ? formatPrice(quote.service_fee_ils!)
                : "لسا ما انحددت"
          }
        />
        {quote && quote.discount_ils > 0 && (
          <Row label="الخصم" value={`-${formatPrice(quote.discount_ils)}`} />
        )}
        <Row label="التوصيل" value="بنحسبه بعد ما تختار منطقة المستلم" />
      </dl>

      <div className="border-t border-blush pt-4">
        <div className="flex items-center justify-between gap-4">
          <span className="text-lg font-bold text-ribbon">المجموع</span>
          <span
            className={`font-sans text-2xl font-bold text-ribbon transition-opacity ${
              isUpdating ? "opacity-50" : ""
            }`}
          >
            {quote ? formatPrice(quote.total_ils) : "—"}
          </span>
        </div>
        {quote && !feeIsSet && (
          <p className="mt-2 text-sm text-soft">
            المجموع هاد ما فيه رسوم الخدمة بعد.
          </p>
        )}
      </div>

            <button
        type="button"
        disabled={!canCheckout || isUpdating}
        onClick={onCheckout}
        className="inline-flex h-12 w-full items-center justify-center rounded-full bg-ribbon px-6 text-lg font-bold text-white transition-opacity disabled:opacity-50"
      >
        كمّل الطلب
      </button>
    </section>
  );
}