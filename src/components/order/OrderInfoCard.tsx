import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const TONES = {
  blush: "bg-blush text-ribbon",
  green: "bg-emerald-50 text-emerald-700",
} as const;

interface OrderInfoCardProps {
  icon: LucideIcon;
  tone?: keyof typeof TONES;
  label: string;
  value: string;
}

export function OrderInfoCard({
  icon: Icon,
  tone = "blush",
  label,
  value,
}: OrderInfoCardProps) {
  return (
    <div className="grid gap-3 rounded-3xl border border-line bg-white p-5">
      <span
        className={cn(
          "flex size-10 items-center justify-center rounded-xl",
          TONES[tone],
        )}
      >
        <Icon className="size-5" strokeWidth={2} aria-hidden="true" />
      </span>
      <div>
        <p className="text-sm text-soft">{label}</p>
        <p className="font-bold text-cocoa">{value}</p>
      </div>
    </div>
  );
}