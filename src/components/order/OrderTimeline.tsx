import { Check } from "lucide-react";
import { ORDER_STEPS } from "@/config/orders";
import { formatOrderDate, formatOrderTime } from "@/lib/date";
import { cn } from "@/lib/utils";

interface OrderTimelineProps {
  /** رقم الخطوة الحالية من 1 لـ 5 */
  current: number;
  createdAt: string;
  deliveredAt: string | null;
  /** الموعد المتوقع (نص جاهز)، بيظهر تحت "وصلت" قبل التسليم */
  expected: string | null;
}

const dateTime = (iso: string) => `${formatOrderDate(iso)} · ${formatOrderTime(iso)}`;

export function OrderTimeline({
  current,
  createdAt,
  deliveredAt,
  expected,
}: OrderTimelineProps) {
  const subLabel = (step: number): string | null => {
    if (step === 1) return dateTime(createdAt);
    if (step === 5) {
      if (deliveredAt) return dateTime(deliveredAt);
      return expected ? `متوقع ${expected}` : null;
    }
    return step === current ? "هلأ" : null;
  };

  return (
    <ol aria-label="مراحل الطلب">
      {ORDER_STEPS.map((label, index) => {
        const step = index + 1;
        const isDone = step < current || (step === current && step === 5);
        const isCurrent = step === current && !isDone;
        const isLast = step === ORDER_STEPS.length;
        const sub = subLabel(step);

        return (
          <li
            key={label}
            aria-current={isCurrent ? "step" : undefined}
            className="flex gap-3"
          >
            <div className="flex flex-col items-center">
              <span
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full border-2",
                  isDone && "border-ribbon bg-ribbon text-white",
                  isCurrent && "border-ribbon bg-white",
                  !isDone && !isCurrent && "border-line bg-white",
                )}
              >
                {isDone && (
                  <Check className="size-4" strokeWidth={3} aria-hidden="true" />
                )}
                {isCurrent && <span className="size-2.5 rounded-full bg-ribbon" />}
              </span>
              {!isLast && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "my-1 min-h-6 w-0.5 flex-1 rounded-full",
                    step < current ? "bg-ribbon" : "bg-blush",
                  )}
                />
              )}
            </div>

            <div className={cn("min-w-0", !isLast && "pb-4")}>
              <p
                className={cn(
                  "font-bold",
                  isDone || isCurrent ? "text-cocoa" : "text-soft",
                )}
              >
                {label}
              </p>
              {sub && <p className="text-sm text-soft">{sub}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}