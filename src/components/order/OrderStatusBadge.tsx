import type { StatusTone } from "@/lib/orders";
import { cn } from "@/lib/utils";

const TONES: Record<StatusTone, { box: string; dot: string }> = {
  amber: { box: "bg-amber-50 text-amber-800", dot: "bg-amber-600" },
  blush: { box: "bg-blush/60 text-ribbon", dot: "bg-ribbon" },
  rose: { box: "bg-rose-50 text-rose-800", dot: "bg-rose-600" },
  green: { box: "bg-emerald-50 text-emerald-800", dot: "bg-emerald-600" },
  gray: { box: "bg-neutral-100 text-neutral-700", dot: "bg-neutral-500" },
};

interface OrderStatusBadgeProps {
  label: string;
  tone: StatusTone;
}

export function OrderStatusBadge({ label, tone }: OrderStatusBadgeProps) {
  const { box, dot } = TONES[tone];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-bold",
        box,
      )}
    >
      <span aria-hidden="true" className={cn("size-2 rounded-full", dot)} />
      {label}
    </span>
  );
}