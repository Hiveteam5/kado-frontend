import { Clock } from "lucide-react";
import { useEffect } from "react";
import { formatCountdown, useCountdown } from "@/hooks/useCountdown";

interface PaymentCountdownProps {
  /** payment_due_at من الطلب */
  dueAt: string;
  /** بيتنادى لما الوقت يخلص: بنجيب حالة الطلب من السيرفر */
  onExpire?: () => void;
}

export function PaymentCountdown({ dueAt, onExpire }: PaymentCountdownProps) {
  const remaining = useCountdown(dueAt);
  const isExpired = remaining === 0;

  useEffect(() => {
    if (isExpired) onExpire?.();
  }, [isExpired, onExpire]);

  return (
    <section className="flex items-center gap-3 rounded-3xl border border-amber-300 bg-amber-50 p-4 text-amber-900 md:gap-4 md:p-5">
      <Clock className="size-6 shrink-0" strokeWidth={2} aria-hidden="true" />

      <div className="min-w-0 flex-1">
        <p className="font-bold">
          {isExpired ? "انتهى وقت الدفع" : "حوّل وارفع الإثبات قبل ما يخلص الوقت"}
        </p>
        <p className="text-sm">بعدها الطلب بيتلغى لحاله.</p>
      </div>

      {remaining !== null && (
        <span
          dir="ltr"
          role="timer"
          className="shrink-0 font-sans text-2xl font-bold tabular-nums md:text-3xl"
        >
          {formatCountdown(remaining)}
        </span>
      )}
    </section>
  );
}