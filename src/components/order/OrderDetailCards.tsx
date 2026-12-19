import { Gift, Info } from "lucide-react";
import type { ReactNode } from "react";
import { CheckoutSection } from "@/components/checkout/CheckoutSection";
import { PAYMENT_STATUS_LABEL } from "@/config/orders";
import { describeDelivery } from "@/lib/delivery";
import { formatPrice } from "@/lib/format";
import type { CheckoutDetails } from "@/types/payment";

/* ---------- صورة التسليم ---------- */

export function DeliveryPhotoCard({ url }: { url: string | null }) {
  return (
    <CheckoutSection title="صورة التسليم">
      {url ? (
        <img
          src={url}
          alt="صورة التسليم"
          className="aspect-4/3 w-full rounded-2xl object-cover"
        />
      ) : (
        <div className="relative aspect-4/3 w-full rounded-2xl bg-blush">
          <span className="absolute bottom-3 end-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm text-ribbon">
            <Info className="size-4" aria-hidden="true" />
            بتظهر هون أول ما توصل
          </span>
        </div>
      )}
      <p className="text-sm text-soft">المتجر بيرفع صورة لحظة التسليم.</p>
    </CheckoutSection>
  );
}

/* ---------- الهدايا والمبلغ ---------- */

export function OrderGiftsCard({ order }: { order: CheckoutDetails }) {
  const showShops = order.orders.length > 1;

  return (
    <CheckoutSection title="الهدايا">
      <div className="grid gap-4">
        {order.orders.map((part) => (
          <div key={part.shop_name} className="grid gap-3">
            {showShops && (
              <p className="text-sm font-bold text-soft">{part.shop_name}</p>
            )}
            {part.items.map((item) => (
              <div key={item.product_id} className="flex items-center gap-3">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-blush text-ribbon">
                  <Gift className="size-6" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-cocoa">{item.name}</p>
                  <p className="truncate text-sm text-soft">
                    × {item.quantity}
                    {item.note ? ` · ${item.note}` : ""}
                  </p>
                </div>
                <p className="shrink-0 font-bold text-cocoa">
                  {formatPrice(Number(item.unit_price_ils) * item.quantity)}
                </p>
              </div>
            ))}
          </div>
        ))}
      </div>

      <dl className="grid gap-2 border-t border-line pt-4">
        <div className="flex items-center justify-between">
          <dt className="text-soft">المجموع</dt>
          <dd className="font-display text-xl text-ribbon">
            {formatPrice(Number(order.total_ils))}
          </dd>
        </div>
        <div className="flex items-center justify-between text-sm">
          <dt className="text-soft">الدفع</dt>
          <dd
            className={
              order.status === "paid"
                ? "font-bold text-emerald-700"
                : "font-bold text-cocoa"
            }
          >
            {order.payment_method.name} · {PAYMENT_STATUS_LABEL[order.status]}
          </dd>
        </div>
      </dl>
    </CheckoutSection>
  );
}

/* ---------- المستلم والموعد ---------- */

function DetailRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <dt className="shrink-0 text-soft">{label}</dt>
      <dd className="text-end font-bold text-cocoa">{children}</dd>
    </div>
  );
}

export function RecipientCard({ order }: { order: CheckoutDetails }) {
  const { recipient } = order;
  const address = [recipient.area, recipient.address, recipient.landmark]
    .filter(Boolean)
    .join(" · ");
  const options = [
    order.is_surprise && "مفاجأة",
    order.is_anonymous && "بدون اسم",
  ].filter(Boolean);

  return (
    <CheckoutSection title="المستلم والموعد">
      <dl className="grid gap-3 text-sm">
        <DetailRow label="المستلم">{recipient.name}</DetailRow>
        <DetailRow label="الجوال">
          <span dir="ltr">{recipient.phone}</span>
        </DetailRow>
        <DetailRow label="العنوان">{address}</DetailRow>
        <DetailRow label="الموعد">
          {describeDelivery(order.delivery_date, order.delivery_slot)}
        </DetailRow>
        {options.length > 0 && (
          <DetailRow label="خيارات">{options.join(" · ")}</DetailRow>
        )}
      </dl>

      {order.gift_message && (
        <p className="rounded-2xl bg-mist p-4 text-cocoa">
          «{order.gift_message}»
        </p>
      )}
    </CheckoutSection>
  );
}