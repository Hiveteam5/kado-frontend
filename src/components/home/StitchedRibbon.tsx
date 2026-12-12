import { cn } from "@/lib/utils";
const WAVE =
  "M -20 122 C 100 122, 140 40, 280 50 S 430 116, 580 94 S 760 28, 920 54 S 1120 114, 1300 104";

interface StitchedRibbonProps {
  className?: string;
}

export function StitchedRibbon({ className }: StitchedRibbonProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1280 130"
      preserveAspectRatio="none"
            className={cn(
        "pointer-events-none absolute inset-x-0 w-full overflow-visible",
        className,
      )}
    >
      <path
        d={WAVE}
        fill="none"
        vectorEffect="non-scaling-stroke"
        className="stroke-blush [stroke-width:22px] lg:[stroke-width:34px]"
      />
      <path
        d={WAVE}
        fill="none"
        strokeLinecap="round"
        strokeDasharray="0 11"
        vectorEffect="non-scaling-stroke"
        className="motion-stitch stroke-ribbon [stroke-width:3px]"
      />
    </svg>
  );
}