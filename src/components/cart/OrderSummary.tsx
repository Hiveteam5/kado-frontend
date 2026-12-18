import { ChevronLeft, Gift, ShieldCheck } from "lucide-react";
import { formatPrice } from "@/lib/format";
import type { CartQuote } from "@/types/cart";

interface OrderSummaryProps {
  quote?: CartQuote;
  isUpdating: boolean;
  canCheckout?: boolean;
  /** بدون onCheckout ما بيطلع زر (شاشة المستلم زرها تحت الفورم) */
  onCheckout?: () => void;
  /** نص الزر: بالسلة "كمّل للمستلم" */
  ctaLabel?: string;
  /** عم نبعت للسيرفر: بنعطّل الزر عشان ما ينبعت مرتين */
  isSubmitting?: boolean;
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
  canCheckout = false,
  onCheckout,
  ctaLabel = "كمّل للمستلم",
  isSubmitting = false,
}: OrderSummaryProps) {
  const feeIsSet = quote?.service_fee_ils != null;
  const availableItems = quote?.items.filter((i) => i.is_available) ?? [];

  return (
    <section
      aria-label="ملخّص الطلب"
      className="flex flex-col gap-4 rounded-3xl border border-line bg-white p-5"
    >
      <h2 className="font-display text-2xl text-ribbon">ملخّص الطلب</h2>

      {availableItems.length > 0 && (
        <ul className="flex flex-col gap-3 border-b border-blush pb-4">
          {availableItems.map((item, index) => (
            <li
              key={`${item.product_id}-${index}`}
              className="flex items-center gap-3"
            >
              <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-blush">
                {item.image_url ? (
                  <img
                    src={item.image_url}
                    alt=""
                    loading="lazy"
                    className="size-full object-cover"
                  />
                ) : (
                  <Gift
                    className="size-5 text-ribbon/60"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-cocoa">
                  {item.name}
                </p>
                <p className="text-sm text-soft">{item.quantity}×</p>
              </div>

              <p className="shrink-0 text-sm font-medium text-ribbon">
                {item.line_total_ils != null
                  ? formatPrice(item.line_total_ils)
                  : "—"}
              </p>
            </li>
          ))}
        </ul>
      )}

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
                : "لسا ما تحدّدت"
          }
        />
        {quote && quote.discount_ils > 0 && (
          <Row label="الخصم" value={`-${formatPrice(quote.discount_ils)}`} />
        )}
        <Row
          label="التوصيل"
          value={
            quote?.delivery_fee_ils != null
              ? formatPrice(quote.delivery_fee_ils)
              : "بنحسبه بعد ما تختار منطقة المستلم"
          }
        />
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

      {onCheckout && (
        <button
          type="button"
          disabled={!canCheckout || isUpdating || isSubmitting}
          onClick={onCheckout}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ribbon px-6 text-lg font-bold text-white transition-opacity disabled:opacity-50"
        >
          {isSubmitting ? "لحظة..." : ctaLabel}
          {!isSubmitting && (
            <ChevronLeft
              className="size-5"
              strokeWidth={2.5}
              aria-hidden="true"
            />
          )}
        </button>
      )}

      <p className="flex items-start gap-2 text-sm text-soft">
        <ShieldCheck
          className="mt-0.5 size-4 shrink-0 text-ribbon"
          strokeWidth={2}
          aria-hidden="true"
        />
        دفعك آمن، وما بنحوّل للمتجر إلا بعد التسليم.
      </p>
    </section>
  );
}