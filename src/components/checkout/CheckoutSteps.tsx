import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = [
  { label: "السلة", mobileLabel: "السلة" },
  { label: "المستلم والتوصيل", mobileLabel: "التوصيل" },
  { label: "الدفع", mobileLabel: "الدفع" },
  { label: "التأكيد", mobileLabel: "التأكيد" },
] as const;

interface CheckoutStepsProps {
  /** رقم الخطوة الحالية من 1 لـ 4 */
  current: 1 | 2 | 3 | 4;
}

export function CheckoutSteps({ current }: CheckoutStepsProps) {
  return (
    <nav
      aria-label="خطوات الطلب"
      className="min-w-0 rounded-3xl border border-line bg-white px-2.5 py-3.5 sm:px-6 md:px-8 md:py-4"
    >
      <ol className="flex min-w-0 items-center justify-between gap-1 sm:gap-3 md:gap-4">
        {STEPS.map(({ label, mobileLabel }, index) => {
          const step = index + 1;
          const isCurrent = step === current;
          const isDone = step < current;
          const isLast = index === STEPS.length - 1;

          return (
            <li
              key={label}
              aria-current={isCurrent ? "step" : undefined}
              className={cn(
                "flex min-w-0 items-center gap-1.5 sm:gap-2.5 md:gap-3",
                !isLast && "flex-1",
              )}
            >
              <span
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold sm:size-8 sm:text-sm md:size-9",
                  isCurrent && "border-ribbon text-ribbon",
                  isDone && "border-ribbon bg-ribbon text-white",
                  !isCurrent && !isDone && "border-line text-soft",
                )}
              >
                {isDone ? (
                  <Check className="size-3.5 sm:size-4" strokeWidth={3} aria-hidden="true" />
                ) : (
                  step
                )}
              </span>

              {/* على الموبايل بنعرض تسمية مختصرة للخطوة الحالية فقط */}
              <span
                className={cn(
                  "whitespace-nowrap text-xs font-bold sm:text-sm md:text-base",
                  isCurrent ? "text-ribbon" : "text-soft",
                  !isCurrent && "max-md:sr-only",
                )}
              >
                <span className="md:hidden">{mobileLabel}</span>
                <span className="hidden md:inline">{label}</span>
              </span>

              {!isLast && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-px min-w-2 flex-1 sm:min-w-4",
                    isDone ? "bg-ribbon/50" : "bg-line",
                  )}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}