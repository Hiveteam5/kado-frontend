import { AlertTriangle, ArrowRight, MessageCircle } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import {
  DeliveryPhotoCard,
  OrderGiftsCard,
  RecipientCard,
} from "@/components/order/OrderDetailCards";
import { OrderStatusBadge } from "@/components/order/OrderStatusBadge";
import { OrderTimeline } from "@/components/order/OrderTimeline";
import { CheckoutSection } from "@/components/checkout/CheckoutSection";
import { supportLink } from "@/config/support";
import { useCheckoutDetails } from "@/hooks/useCheckoutDetails";
import { formatOrderDate } from "@/lib/date";
import { describeDelivery } from "@/lib/delivery";
import { PART_STEP, summarizeOrder } from "@/lib/orders";

const PILL =
  "inline-flex h-10 items-center gap-2 rounded-full border border-line bg-white px-4 text-sm font-bold text-ribbon transition-colors hover:bg-blush";

export function OrderDetailsPage() {
  const { code } = useParams<{ code: string }>();
  const query = useCheckoutDetails(code);
  const order = query.data;

  const back = (
    <Link
      to="/orders"
      className="inline-flex items-center gap-2 text-sm font-bold text-ribbon hover:underline"
    >
      <ArrowRight className="size-4" aria-hidden="true" />
      طلباتي
    </Link>
  );

  if (query.isPending) {
    return <p className="py-16 text-center text-soft">عم نحمّل الطلب…</p>;
  }

  if (query.isError || !order) {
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

  const summary = summarizeOrder(order.status, order.orders);
  const expected = describeDelivery(order.delivery_date, order.delivery_slot);
  const showShops = order.orders.length > 1;
  const canReport = order.orders.some((part) => part.can_report_problem);

  const problemLink = canReport
    ? supportLink(`مرحبا، عندي مشكلة بالطلب ${order.tracking_code}`)
    : null;
  const supportHref = supportLink(`مرحبا، بدي مساعدة بالطلب ${order.tracking_code}`);

  return (
    <div className="grid gap-6">
      {back}

      <header className="grid gap-3">
        <div>
          <h1 dir="ltr" className="text-start font-display text-3xl text-ribbon md:text-4xl">
            #{order.tracking_code}
          </h1>
          <p className="text-soft">
            طلبت {formatOrderDate(order.created_at)} · الوصول المتوقع: {expected}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <OrderStatusBadge label={summary.label} tone={summary.tone} />

          {problemLink && (
            <a href={problemLink} target="_blank" rel="noopener noreferrer" className={PILL}>
              <AlertTriangle className="size-4" aria-hidden="true" />
              في مشكلة بالطلب
            </a>
          )}
          {supportHref && (
            <a href={supportHref} target="_blank" rel="noopener noreferrer" className={PILL}>
              <MessageCircle className="size-4" aria-hidden="true" />
              تواصل مع الدعم
            </a>
          )}
        </div>

        {order.status === "awaiting_payment" && (
          <p className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-900">
            لسا ما ارسلتي إثبات الدفع.{" "}
            <Link
              to={`/checkout/payment/${order.tracking_code}`}
              className="font-bold underline"
            >
              ارفعي الإثبات
            </Link>
          </p>
        )}
      </header>

      {order.orders.map((part) => {
        const step = PART_STEP[part.status];

        return (
          <section key={part.shop_name} className="grid gap-4">
            {showShops && (
              <h2 className="font-display text-xl text-cocoa">{part.shop_name}</h2>
            )}

            <div className="grid items-start gap-6 xl:grid-cols-2">
              <CheckoutSection title="تتبع الطلب">
                {step === null ? (
                  <p className="text-soft">
                    {part.status === "rejected"
                      ? "المتجر ما قدر يجهّز هالجزء من الطلب."
                      : "انلغى هالجزء من الطلب."}
                  </p>
                ) : (
                  <OrderTimeline
                    current={step}
                    createdAt={order.created_at}
                    deliveredAt={part.delivered_at}
                    expected={expected}
                  />
                )}
              </CheckoutSection>

              <DeliveryPhotoCard url={part.delivery_photo_url} />
            </div>
          </section>
        );
      })}

      <div className="grid items-start gap-6 xl:grid-cols-2">
        <OrderGiftsCard order={order} />
        <RecipientCard order={order} />
      </div>
    </div>
  );
}