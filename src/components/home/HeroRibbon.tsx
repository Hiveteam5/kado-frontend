import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

interface HeroRibbonProps {
  className?: string;
}

/* شريط الهوية: خطين متقاطعين بعرض ثابت + عقدة قلب عند التقاطع (صفحة 8 بالدليل).
   معكوس لأنه على العنابي. العمودي ديسكتوب بس عشان ما يقطع النص. */
export function HeroRibbon({ className }: HeroRibbonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0", className)}
    >
      <div className="absolute inset-y-0 left-1/2 hidden w-7 -translate-x-1/2 bg-blush lg:block" />

      <div className="absolute inset-x-0 bottom-[45px] h-5 translate-y-1/2 bg-blush lg:bottom-[65px] lg:h-7" />

      <span className="absolute bottom-[45px] left-1/2 flex size-14 -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-2xl bg-blush lg:bottom-[65px] lg:size-[72px] lg:rounded-3xl">
        <Heart
          className="size-6 fill-ribbon text-ribbon lg:size-8"
          strokeWidth={2}
        />
      </span>
    </div>
  );
}