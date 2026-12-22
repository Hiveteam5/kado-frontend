import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { AdminCard } from "@/components/admin/AdminCard";
import { OrderStatusForm } from "@/components/admin/OrderStatusForm";
import { OrderStatusBadge } from "@/components/order/OrderStatusBadge";
import {
  useAdminCheckout,
  useUpdateCheckoutStatus,
} from "@/hooks/useAdminOrders";
import {
  allowedNextStatuses,
  CHECKOUT_LABEL,
  CHECKOUT_TONE,
  formatDelivery,
  ils,
  PAYMENT_LABEL,
} from "@/lib/adminOrders";
import { timeAgo } from "@/lib/time";

function Info({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-line/50 py-2.5 text-sm last:border-b-0">
      <dt className="shrink-0 text-soft">{label}</dt>
      <dd className="min-w-0 text-end font-medium text-cocoa wrap-anywhere">
        {children}
      </dd>
    </div>
  );
}

function Chip({
  tone,
  children,
}: {
  tone: "amber" | "plain";
  children: ReactNode;
}) {
  return (
    <span
      className={
        tone === "amber"
          ? "rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-900"
          : "rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-700"
      }
    >
      {children}
    </span>
  );
}

/** الأب بيحط key={code} عشان اللوحة تتصفّر مع كل طلب */
export function OrderDetailPanel({ code }: { code: string }) {
  const query = useAdminCheckout(code);
  const update = useUpdateCheckoutStatus(code);

  if (query.isPending) {
    return (
      <AdminCard>
        <p className="py-8 text-center text-soft">عم نحمّل الطلب…</p>
      </AdminCard>
    );
  }

  if (query.isError || !query.data) {
    return (
      <AdminCard>
        <p role="alert" className="py-8 text-center text-red-700">
          {query.error instanceof Error
            ? query.error.message
            : "ما قدرنا نجيب الطلب"}
        </p>
      </AdminCard>
    );
  }

  const order = query.data;
  const allowed = allowedNextStatuses(order.status, order.orders);
  const payment = order.payments[0];

  return (
    <AdminCard>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-sans text-xl font-bold text-ribbon">
          <bdi>#{order.tracking_code}</bdi>
        </h2>
        <OrderStatusBadge
          label={CHECKOUT_LABEL[order.status]}
          tone={CHECKOUT_TONE[order.status]}
        />
      </div>
      <p className="-mt-2 text-xs text-soft">
        وصل {timeAgo(order.created_at)}
      </p>

      <div className="flex flex-wrap gap-2">
        {order.is_surprise && <Chip tone="amber">مفاجأة</Chip>}
        <Chip tone={order.is_anonymous ? "amber" : "plain"}>
          {order.is_anonymous ? "مجهول" : "مش مجهول"}
        </Chip>
      </div>

      {order.is_surprise && (
        <p className="rounded-2xl bg-amber-50 p-3 text-sm font-medium text-amber-900">
          مفاجأة: ما حدا يتواصل مع المستلم قبل التسليم.
        </p>
      )}
      {order.is_anonymous && (
        <p className="rounded-2xl bg-amber-50 p-3 text-sm font-medium text-amber-900">
          مجهول: ما تذكري اسم المرسل للمستلم.
        </p>
      )}

      {order.orders.map((part) => (
        <div key={part.id} className="grid gap-2 rounded-2xl bg-mist p-3">
          <p className="text-sm font-bold text-ribbon">{part.shop_name}</p>
          <ul className="grid gap-1.5">
            {part.items.map((item, index) => (
              <li
                key={`${item.product_id}-${index}`}
                className="flex items-baseline justify-between gap-2 text-sm"
              >
                <span className="min-w-0">
                  {item.name} × {item.quantity}
                  {item.note && (
                    <span className="block text-xs text-soft">
                      ملاحظة: {item.note}
                    </span>
                  )}
                </span>
                <bdi className="shrink-0 font-medium text-ribbon">
                  {ils(item.unit_price_ils)}
                </bdi>
              </li>
            ))}
          </ul>
        </div>
      ))}

      {order.gift_message && (
        <div className="rounded-2xl bg-blush/40 p-3 text-sm">
          <p className="mb-1 text-xs text-soft">رسالة الهدية</p>
          <p className="font-medium text-ribbon">«{order.gift_message}»</p>
        </div>
      )}

      <dl>
        <Info label="المستلم">{order.recipient.name}</Info>
        <Info label="الجوال">
          <bdi>{order.recipient.phone}</bdi>
        </Info>
        <Info label="العنوان">
          {[order.recipient.area, order.recipient.address, order.recipient.landmark]
            .filter(Boolean)
            .join(" · ")}
        </Info>
        <Info label="الموعد">
          {formatDelivery(order.delivery_date, order.delivery_slot)}
        </Info>
        <Info label="الزبون">{order.customer.name ?? "—"}</Info>
        <Info label="الدفع">
          {payment
            ? `${PAYMENT_LABEL[payment.status] ?? payment.status} · ${payment.amount} ${payment.currency}`
            : "—"}
        </Info>
        <Info label="المجموع">
          <bdi>{ils(order.total_ils)}</bdi>
          {order.currency !== "ILS" && (
            <bdi className="block text-xs text-soft">
              {order.total_due} {order.currency}
            </bdi>
          )}
        </Info>
      </dl>

      {update.isError && (
        <p
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50 p-3 text-sm text-red-800"
        >
          {update.error instanceof Error
            ? update.error.message
            : "ما قدرنا نغيّر الحالة"}
        </p>
      )}

      <div className="grid gap-3 border-t border-line/60 pt-4">
        <p className="text-sm font-bold text-cocoa">تغيير الحالة</p>
        <OrderStatusForm
          key={order.orders.map((o) => o.status).join(",")}
          allowed={allowed}
          isPending={update.isPending}
          onSubmit={(input) => update.mutate(input)}
        />
      </div>

      <Link
        to={`/admin/orders/${order.tracking_code}`}
        className="text-center text-sm font-bold text-ribbon hover:underline"
      >
        التفاصيل الكاملة (السجل والصور)
      </Link>
    </AdminCard>
  );
}