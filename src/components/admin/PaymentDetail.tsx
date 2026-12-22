import { AlertTriangle, Check, ExternalLink, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { AdminCard } from "@/components/admin/AdminCard";
import { OrderStatusBadge } from "@/components/order/OrderStatusBadge";
import { PAYMENT_LABEL } from "@/lib/adminOrders";
import { formatDateTime, formatMoney } from "@/lib/format";
import type { AdminPayment, PaymentReview } from "@/types/admin";

const REASON_MAX = 200;

interface PaymentDetailProps {
  payment: AdminPayment;
  isPending: boolean;
  onReview: (id: number, review: PaymentReview) => void;
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-line/50 py-3 last:border-b-0">
      <dt className="text-sm text-soft">{label}</dt>
      <dd className="min-w-0 text-end font-bold text-cocoa wrap-anywhere">
        {children}
      </dd>
    </div>
  );
}

/** الأب بيحط key={payment.id} عشان الحالة (السبب، التأكيد) تتصفّر مع كل دفعة */
export function PaymentDetail({
  payment,
  isPending,
  onReview,
}: PaymentDetailProps) {
  const [reason, setReason] = useState("");
  const [confirmApprove, setConfirmApprove] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const trimmed = reason.trim();

  return (
    <AdminCard>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-sans text-2xl font-bold text-ribbon">
          <bdi>#{payment.tracking_code}</bdi>
        </h2>
        <OrderStatusBadge label="بانتظار المراجعة" tone="blush" />
      </div>

      {payment.same_ref_payments.length > 0 && (
        <div
          role="alert"
          className="grid gap-2 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900"
        >
          <p className="flex items-center gap-2 font-bold">
            <AlertTriangle className="size-4 shrink-0" aria-hidden="true" />
            نفس رقم الحوالة موجود بطلب ثاني، ممكن انستخدمت مرتين.
          </p>
          <ul className="grid gap-1">
            {payment.same_ref_payments.map((other) => (
              <li key={other.tracking_code}>
                <bdi className="font-sans font-medium">{other.tracking_code}</bdi>
                {" · "}
                {PAYMENT_LABEL[other.status] ?? other.status}
                {other.rejection_reason && ` (${other.rejection_reason})`}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-5 md:grid-cols-[1fr_15rem]">
        <dl>
          <Row label="الزبون">{payment.customer_name ?? "—"}</Row>
          <Row label="المبلغ">
            <bdi>{formatMoney(payment.amount, payment.currency)}</bdi>
          </Row>
          <Row label="طريقة الدفع">{payment.payment_method.name}</Row>
          <Row label="رقم العملية">
            <bdi>{payment.transaction_ref ?? "—"}</bdi>
          </Row>
          <Row label="هاتف المرسل">
            <bdi>{payment.sender_phone}</bdi>
          </Row>
          <Row label="التاريخ">{formatDateTime(payment.sent_at)}</Row>
        </dl>

        <a
          href={payment.proof_url}
          target="_blank"
          rel="noreferrer"
          aria-label="فتح صورة التحويل بحجم كامل"
          className="grid aspect-3/4 h-fit place-items-center overflow-hidden rounded-2xl bg-blush/40"
        >
          {imageFailed ? (
            <span className="grid justify-items-center gap-2 p-4 text-center text-sm text-ribbon">
              <ExternalLink className="size-5" aria-hidden="true" />
              ما انعرضت الصورة. افتحيها بصفحة جديدة أو حدّثي القائمة.
            </span>
          ) : (
            <img
              src={payment.proof_url}
              alt={`صورة تحويل الطلب ${payment.tracking_code}`}
              loading="lazy"
              onError={() => setImageFailed(true)}
              className="size-full object-cover"
            />
          )}
        </a>
      </div>

      <div className="grid gap-2">
        <label
          htmlFor={`reason-${payment.id}`}
          className="text-sm font-bold text-cocoa"
        >
          سبب الرفض (يوصل للزبون)
        </label>
        <textarea
          id={`reason-${payment.id}`}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          maxLength={REASON_MAX}
          rows={3}
          placeholder="مثلاً: المبلغ ناقص"
          className="rounded-2xl border border-line bg-white p-3 text-cocoa placeholder:text-soft/60 focus-visible:outline-2 focus-visible:outline-ribbon"
        />
        <p className="text-xs text-soft">
          {reason.length}/{REASON_MAX}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3">
        <button
          type="button"
          disabled={isPending || trimmed === ""}
          onClick={() =>
            onReview(payment.id, {
              status: "rejected",
              rejection_reason: trimmed,
            })
          }
          className="inline-flex h-11 items-center gap-2 rounded-full border-2 border-ribbon/40 px-6 font-bold text-ribbon hover:bg-blush disabled:opacity-40"
        >
          رفض
          <X className="size-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          disabled={isPending}
          onClick={() => {
            if (!confirmApprove) {
              setConfirmApprove(true);
              return;
            }
            onReview(payment.id, { status: "approved" });
          }}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-ribbon px-6 font-bold text-white hover:bg-ribbon-deep disabled:opacity-50"
        >
          {isPending
            ? "لحظة..."
            : confirmApprove
              ? "اضغطي مرة ثانية للتأكيد النهائي"
              : "تأكيد الدفع وإرسال الطلب للمتجر"}
          {!isPending && <Check className="size-4" aria-hidden="true" />}
        </button>
      </div>
    </AdminCard>
  );
}