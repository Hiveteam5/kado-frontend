import { AlertTriangle, ArrowRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { AdminCard, AdminField } from "@/components/admin/AdminCard";
import { OrderStatusForm } from "@/components/admin/OrderStatusForm";
import { ShopOrderCard } from "@/components/admin/ShopOrderCard";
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
import { formatDateTime } from "@/lib/format";

function Warning({ children }: { children: React.ReactNode }) {
  return (
    <p
      role="alert"
      className="flex items-start gap-2 rounded-2xl border border-amber-300 bg-amber-50 p-4 font-medium text-amber-900"
    >
      <AlertTriangle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
      {children}
    </p>
  );
}

export function AdminOrderDetailsPage() {
  const { code = "" } = useParams();
  const query = useAdminCheckout(code);
  const update = useUpdateCheckoutStatus(code);

  const back = (
    <Link
      to="/admin/orders"
      className="inline-flex items-center gap-1 text-sm font-bold text-ribbon hover:underline"
    >
      <ArrowRight className="size-4" aria-hidden="true" />
      كل الطلبات
    </Link>
  );

  if (query.isPending) {
    return <p className="py-12 text-center text-soft">عم نحمّل الطلب…</p>;
  }

  if (query.isError || !query.data) {
    return (
      <div className="grid justify-items-start gap-4">
        {back}
        <p role="alert" className="text-red-700">
          {query.error instanceof Error
            ? query.error.message
            : "ما قدرنا نجيب الطلب"}
        </p>
      </div>
    );
  }

  const order = query.data;
  const allowed = allowedNextStatuses(order.status, order.orders);

  return (
    <div className="grid gap-5">
      {back}

      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 dir="ltr" className="font-sans text-2xl font-bold text-ribbon">
            {order.tracking_code}
          </h1>
          <p className="text-sm text-soft">{formatDateTime(order.created_at)}</p>
        </div>
        <OrderStatusBadge
          label={CHECKOUT_LABEL[order.status]}
          tone={CHECKOUT_TONE[order.status]}
        />
      </header>

      {order.is_surprise && (
        <Warning>
          مفاجأة: ما حدا يتواصل مع المستلم قبل التسليم.
        </Warning>
      )}
      {order.is_anonymous && (
        <Warning>مجهول: ما تذكري اسم المرسل للمستلم.</Warning>
      )}

      <AdminCard title="تغيير الحالة">
        {update.isError && (
          <p
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50 p-3 text-red-800"
          >
            {update.error instanceof Error
              ? update.error.message
              : "ما قدرنا نغيّر الحالة"}
          </p>
        )}
        <OrderStatusForm
          key={order.orders.map((o) => o.status).join(",")}
          allowed={allowed}
          isPending={update.isPending}
          onSubmit={(input) => update.mutate(input)}
        />
      </AdminCard>

      <div className="grid gap-5 md:grid-cols-2">
        <AdminCard title="الزبون">
          <dl className="grid gap-3">
            <AdminField label="الاسم" value={order.customer.name} />
            <AdminField label="الإيميل" value={order.customer.email} />
            <AdminField label="الهاتف" value={order.customer.phone} />
          </dl>
        </AdminCard>

        <AdminCard title="المستلم">
          <dl className="grid gap-3">
            <AdminField label="الاسم" value={order.recipient.name} />
            <AdminField label="الهاتف" value={order.recipient.phone} />
            <AdminField label="المنطقة" value={order.recipient.area} />
            <AdminField label="العنوان" value={order.recipient.address} />
            <AdminField label="أقرب معلم" value={order.recipient.landmark} />
          </dl>
        </AdminCard>
      </div>

      <AdminCard title="التوصيل والرسالة">
        <dl className="grid gap-3">
          <AdminField
            label="الموعد"
            value={formatDelivery(order.delivery_date, order.delivery_slot)}
          />
          <AdminField label="رسالة الهدية" value={order.gift_message} />
        </dl>
      </AdminCard>

      {order.orders.map((part) => (
        <ShopOrderCard key={part.id} order={part} />
      ))}

      <AdminCard title="المبالغ">
        <dl className="grid gap-2">
          <AdminField label="مجموع الهدايا" value={ils(order.subtotal_ils)} />
          <AdminField label="التوصيل" value={ils(order.delivery_fee_ils)} />
          <AdminField label="رسوم الخدمة" value={ils(order.service_fee_ils)} />
          <AdminField label="الخصم" value={ils(order.discount_ils)} />
          <AdminField label="المجموع بالشيكل" value={ils(order.total_ils)} />
          <AdminField label="سعر الصرف" value={order.exchange_rate} />
          <AdminField
            label="المطلوب من الزبون"
            value={`${order.total_due} ${order.currency}`}
          />
        </dl>
      </AdminCard>

      <AdminCard title="الدفعات">
        {order.payments.length === 0 ? (
          <p className="text-soft">ما في دفعات.</p>
        ) : (
          <ul className="divide-y divide-line">
            {order.payments.map((payment, index) => (
              <li key={payment.id ?? index} className="grid gap-1 py-3">
                <p className="font-bold text-cocoa">
                  {payment.amount} {payment.currency} ·{" "}
                  {PAYMENT_LABEL[payment.status] ?? payment.status}
                </p>
                {payment.transaction_ref && (
                  <p className="text-sm text-soft">
                    رقم الحوالة: {payment.transaction_ref}
                  </p>
                )}
                {payment.reviewed_at && (
                  <p className="text-sm text-soft">
                    راجعها{" "}
                    {typeof payment.reviewed_by === "string"
                      ? payment.reviewed_by
                      : (payment.reviewed_by?.name ?? "—")}{" "}
                    · {formatDateTime(payment.reviewed_at)}
                  </p>
                )}
                {payment.rejection_reason && (
                  <p className="text-sm text-red-700">
                    سبب الرفض: {payment.rejection_reason}
                  </p>
                )}
                {payment.proof_url && (
                  <a
                    href={payment.proof_url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-bold text-ribbon hover:underline"
                  >
                    عرض الإثبات
                  </a>
                )}
              </li>
            ))}
          </ul>
        )}
      </AdminCard>
    </div>
  );
}