import { CheckCircle2, Hourglass, XCircle, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { CopyButton } from "@/components/payment/CopyButton";
import type { Checkout, CheckoutStatus } from "@/types/payment";

type FinalStatus = Exclude<CheckoutStatus, "awaiting_payment">;

const NOTICES: Record<
  FinalStatus,
  { icon: LucideIcon; title: string; text: string }
> = {
  payment_review: {
    icon: Hourglass,
    title: "استلمنا إثبات التحويل",
    text: "فريقنا عم يراجع الدفع. ما في إلغاء بعد الإرسال، ولأي استفسار تواصلي مع الدعم عالواتساب.",
  },
  paid: {
    icon: CheckCircle2,
    title: "تمت الموافقة على الدفع",
    text: "طلبك بيتجهّز، وتقدري تتابعيه من طلباتي.",
  },
  expired: {
    icon: XCircle,
    title: "انتهى وقت الدفع",
    text: "خلص الوقت قبل ما نستلم الدفع، فالطلب انلغى. تقدري تعملي طلب جديد.",
  },
  cancelled: {
    icon: XCircle,
    title: "الطلب ملغي",
    text: "هالطلب انلغى. تقدري تعملي طلب جديد.",
  },
};

export function PaymentStatusNotice({ checkout }: { checkout: Checkout }) {
  if (checkout.status === "awaiting_payment") return null;

  const { icon: Icon, title, text } = NOTICES[checkout.status];
  const isClosed =
    checkout.status === "expired" || checkout.status === "cancelled";

  return (
    <section className="grid justify-items-center gap-4 rounded-3xl border border-line bg-white p-8 text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-blush text-ribbon">
        <Icon className="size-8" strokeWidth={2} aria-hidden="true" />
      </span>

      <h1 className="font-display text-2xl text-ribbon">{title}</h1>
      <p className="max-w-md text-soft">{text}</p>

      <div className="flex items-center gap-3 rounded-2xl bg-mist px-4 py-3">
        <div className="text-start">
          <p className="text-sm text-soft">رقم الطلب</p>
          <p dir="ltr" className="font-bold text-cocoa">
            {checkout.tracking_code}
          </p>
        </div>
        <CopyButton value={checkout.tracking_code} label="رقم الطلب" />
      </div>

      <Link
        to={isClosed ? "/cart" : "/orders"}
        className="inline-flex h-12 items-center rounded-full bg-ribbon px-8 font-bold text-white transition-colors hover:bg-ribbon-deep"
      >
        {isClosed ? "رجوع للسلة" : "طلباتي"}
      </Link>
    </section>
  );
}