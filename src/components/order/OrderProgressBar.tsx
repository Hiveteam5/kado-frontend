import { cn } from "@/lib/utils";

export const ORDER_STEPS = [
  "تم الطلب",
  "تأكيد الدفع",
  "المتجر بيجهّز",
  "بالطريق",
  "وصلت",
] as const;

interface OrderProgressBarProps {
  /** رقم الخطوة الحالية من 1 لـ 5 */
  current: number;
}

export function OrderProgressBar({ current }: OrderProgressBarProps) {
  return (
    <ol className="grid grid-cols-5 gap-2 md:gap-3" aria-label="مراحل الطلب">
      {ORDER_STEPS.map((label, index) => {
        const step = index + 1;
        const reached = step <= current;
        const isCurrent = step === current;

        return (
          <li
            key={label}
            aria-current={isCurrent ? "step" : undefined}
            className="grid content-start gap-2"
          >
            <span
              className={cn("h-1 rounded-full", reached ? "bg-ribbon" : "bg-blush")}
            />
            <span
              className={cn(
                "text-xs md:text-sm",
                isCurrent
                  ? "font-bold text-cocoa"
                  : reached
                    ? "text-cocoa"
                    : "text-soft",
              )}
            >
              {label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}