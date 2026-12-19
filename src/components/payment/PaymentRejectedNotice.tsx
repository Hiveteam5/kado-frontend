import { AlertTriangle } from "lucide-react";

interface PaymentRejectedNoticeProps {
  reason: string | null;
}

export function PaymentRejectedNotice({ reason }: PaymentRejectedNoticeProps) {
  return (
    <section
      role="alert"
      className="flex items-start gap-3 rounded-3xl border border-red-300 bg-red-50 p-4 text-red-900 md:p-5"
    >
      <AlertTriangle
        className="mt-0.5 size-6 shrink-0"
        strokeWidth={2}
        aria-hidden="true"
      />
      <div>
        <p className="font-bold">ما قدرنا نقبل إثبات التحويل</p>
        {reason && <p className="text-sm">السبب: {reason}</p>}
        <p className="text-sm">
          جدّدنالك وقت الدفع، ارفعي الإثبات من جديد.
        </p>
      </div>
    </section>
  );
}