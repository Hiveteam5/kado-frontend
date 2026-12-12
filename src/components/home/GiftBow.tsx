import { cn } from "@/lib/utils";

interface GiftBowProps {
  className?: string;
}

/* الحدّ العنابي بيخلي الفيونكة واضحة فوق الأبيض والعنابي */
const OUTLINE = "stroke-ribbon [stroke-width:5px] [stroke-linejoin:round]";

export function GiftBow({ className }: GiftBowProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 84"
      className={cn("overflow-visible", className)}
      fill="currentColor"
    >
      <path
        className={OUTLINE}
        d="M60 50 C 40 62, 6 60, 4 32 C 3 8, 38 6, 56 38 Z"
      />
      <path
        className={OUTLINE}
        d="M60 50 C 80 62, 114 60, 116 32 C 117 8, 82 6, 64 38 Z"
      />
      <path className={OUTLINE} d="M54 52 L36 80 L54 72 Z" />
      <path className={OUTLINE} d="M66 52 L84 80 L66 72 Z" />
      <rect className={OUTLINE} x="48" y="34" width="24" height="24" rx="9" />
      <g
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
        className="stroke-ribbon/30"
      >
        <path d="M50 38 C 30 22, 16 26, 14 36" />
        <path d="M70 38 C 90 22, 104 26, 106 36" />
        <path d="M53 40 Q60 36 67 40" />
      </g>
    </svg>
  );
}