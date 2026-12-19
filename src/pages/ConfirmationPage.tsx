import { Banknote, CalendarDays, Check, Truck, User } from "lucide-react";
import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import { Container } from "@/components/layout/Container";
import { OrderInfoCard } from "@/components/order/OrderInfoCard";
import { OrderProgressBar } from "@/components/order/OrderProgressBar";
import { CopyButton } from "@/components/payment/CopyButton";
import { PaymentStatusNotice } from "@/components/payment/PaymentStatusNotice";
import { currencyName } from "@/config/currencies";
import { useAuth } from "@/hooks/useAuth";
import { useCheckoutDetails } from "@/hooks/useCheckoutDetails";
import { describeDelivery } from "@/lib/delivery";

const BUTTON_BASE =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full px-8 font-bold transition-colors";

export function ConfirmationPage() {
  const { code } = useParams<{ code: string }>();
  const location = useLocation();
  const { token, isLoading: isAuthLoading } = useAuth();
  const query = useCheckoutDetails(code);

  if (isAuthLoading) return null;
  if (!token) {
    const next = encodeURIComponent(location.pathname);
    return <Navigate to={`/login?next=${next}`} replace />;
  }

  const order = query.data;

  /* لسا ما دفعت: بنرجّعها لصفحة الدفع */
  if (code && order?.status === "awaiting_payment") {
    return <Navigate to={`/checkout/payment/${code}`} replace />;
  }

  let content;

  if (query.isPending) {
    content = <p className="py-16 text-center text-soft">عم نحمّل طلبك…</p>;
  } else if (query.isError || !order) {
    content = (
      <div className="grid justify-items-center gap-4 py-16 text-center">
        <p className="font-bold">
          {query.error instanceof Error
            ? query.error.message
            : "ما قدرنا نجيب الطلب"}
        </p>
        <Link
          to="/orders"
          className={`${BUTTON_BASE} border-2 border-ribbon text-ribbon hover:bg-blush`}
        >
          طلباتي
        </Link>
      </div>
    );
  } else if (order.status === "expired" || order.status === "cancelled") {
    content = <PaymentStatusNotice checkout={order} />;
  } else {
    const isPaid = order.status === "paid";

    content = (
      <div className="mx-auto grid max-w-3xl gap-6">
        <header className="grid justify-items-center gap-3 text-center">
          <span className="flex size-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
            <Check className="size-8" strokeWidth={2.5} aria-hidden="true" />
          </span>
          <h1 className="font-display text-3xl text-ribbon md:text-4xl">
            طلبك وصلنا.
          </h1>
          <p className="text-soft">
            {isPaid
              ? "تم تأكيد الدفع وطلبك بيتجهّز."
              : "رح نراجع التحويل ونبعت الطلب للمتجر."}
          </p>
        </header>

        <section className="grid gap-5 rounded-3xl border border-line bg-white p-5 md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm text-soft">رقم الطلب</p>
              <p className="flex items-center gap-2 font-display text-2xl text-cocoa">
                <span dir="ltr">#{order.tracking_code}</span>
                <CopyButton value={order.tracking_code} label="رقم الطلب" />
              </p>
            </div>

            <span
              className={
                isPaid
                  ? "inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-sm font-bold text-emerald-800"
                  : "inline-flex items-center gap-2 rounded-full bg-amber-50 px-3 py-1 text-sm font-bold text-amber-800"
              }
            >
              <span
                aria-hidden="true"
                className={`size-2 rounded-full ${isPaid ? "bg-emerald-600" : "bg-amber-600"}`}
              />
              {isPaid ? "تم تأكيد الدفع" : "بانتظار تأكيد الدفع"}
            </span>
          </div>

          <hr className="border-line" />

          <OrderProgressBar current={isPaid ? 2 : 1} />
        </section>

        <div className="grid gap-4 sm:grid-cols-3">
          <OrderInfoCard
            icon={User}
            label="المستلم"
            value={`${order.recipient.name} · ${order.recipient.area}`}
          />
          <OrderInfoCard
            icon={CalendarDays}
            label="الموعد"
            value={describeDelivery(order.delivery_date, order.delivery_slot)}
          />
          <OrderInfoCard
            icon={Banknote}
            tone="green"
            label="المبلغ"
            value={`${order.total_due} ${currencyName(order.currency)} · ${order.payment_method.name}`}
          />
        </div>

        <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row">
          <Link
            to="/orders"
            className={`${BUTTON_BASE} bg-ribbon text-white hover:bg-ribbon-deep`}
          >
            تابع طلبك
            <Truck className="size-5" aria-hidden="true" />
          </Link>
          <Link
            to="/"
            className={`${BUTTON_BASE} border-2 border-line text-ribbon hover:bg-blush`}
          >
            ارجع للرئيسية
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="flex-1 py-8 text-cocoa md:py-12">
      <Container>{content}</Container>
    </main>
  );
}