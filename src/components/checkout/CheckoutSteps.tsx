import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = ["السلة", "المستلم والتوصيل", "الدفع", "التأكيد"] as const;

interface CheckoutStepsProps {
  /** رقم الخطوة الحالية من 1 لـ 4 */
  current: 1 | 2 | 3 | 4;
}

export function CheckoutSteps({ current }: CheckoutStepsProps) {
  return (
    <nav
      aria-label="خطوات الطلب"
      className="rounded-3xl border border-line bg-white px-4 py-4 md:px-8"
    >
      <ol className="flex items-center gap-2 md:gap-4">
        {STEPS.map((label, index) => {
          const step = index + 1;
          const isCurrent = step === current;
          const isDone = step < current;
          const isLast = index === STEPS.length - 1;

          return (
            <li
              key={label}
              aria-current={isCurrent ? "step" : undefined}
              className={cn("flex items-center gap-2 md:gap-3", !isLast && "flex-1")}
            >
              <span
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold md:size-9",
                  isCurrent && "border-ribbon text-ribbon",
                  isDone && "border-ribbon bg-ribbon text-white",
                  !isCurrent && !isDone && "border-line text-soft",
                )}
              >
                {isDone ? (
                  <Check className="size-4" strokeWidth={3} aria-hidden="true" />
                ) : (
                  step
                )}
              </span>

              {/* على الموبايل بنعرض اسم الخطوة الحالية بس */}
              <span
                className={cn(
                  "whitespace-nowrap text-sm font-bold md:text-base",
                  isCurrent ? "text-ribbon" : "text-soft",
                  !isCurrent && "max-md:sr-only",
                )}
              >
                {label}
              </span>

              {!isLast && (
                <span aria-hidden="true" className="h-px flex-1 bg-line" />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}