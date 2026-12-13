import { Minus, Plus } from "lucide-react";

interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
}: QuantityStepperProps) {
  const buttonClass =
    "flex size-10 items-center justify-center rounded-full bg-mist text-ribbon transition-colors hover:bg-blush disabled:opacity-40 disabled:hover:bg-mist";

  return (
    <div
      role="group"
      aria-label="الكمية"
      className="inline-flex items-center gap-1 rounded-full border border-line bg-white p-1"
    >
      <button
        type="button"
        aria-label="زيادة الكمية"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
        className={buttonClass}
      >
        <Plus className="size-5" strokeWidth={2} aria-hidden="true" />
      </button>

      <span
        aria-live="polite"
        className="min-w-10 text-center text-lg font-bold text-cocoa"
      >
        {value}
      </span>

      <button
        type="button"
        aria-label="تقليل الكمية"
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
        className={buttonClass}
      >
        <Minus className="size-5" strokeWidth={2} aria-hidden="true" />
      </button>
    </div>
  );
}