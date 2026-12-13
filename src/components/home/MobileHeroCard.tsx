import { ArrowLeft, Gift } from "lucide-react";
import { cn } from "@/lib/utils";

interface MobileHeroCardProps {
  onSendClick?: () => void;
  className?: string;
}

export function MobileHeroCard({ onSendClick, className }: MobileHeroCardProps) {
  return (
    <section
      aria-labelledby="mobile-hero-title"
      className={cn("flex overflow-hidden rounded-3xl bg-ribbon", className)}
    >
      <div className="flex flex-1 flex-col items-start gap-3 p-5">
        <span className="rounded-full bg-blush px-3 py-1 text-sm font-bold text-ribbon">
          كادو بتقرب المسافات 
        </span>

        <h1
          id="mobile-hero-title"
          className="font-display text-[34px] leading-tight text-white"
        >
          من بعيد، بس قريب.
        </h1>

        <p className="text-[15px] leading-6 text-blush">
          ابعتي هدية لأهلك بغزة، وإحنا بنوصلها لحد الباب.
        </p>

        <button
          type="button"
          onClick={onSendClick}
          className="mt-1 inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 font-bold text-ribbon"
        >
          ابعث كادو
          <ArrowLeft className="size-5" strokeWidth={2} aria-hidden="true" />
        </button>
      </div>

      <div
        aria-hidden="true"
        className="flex w-[30%] items-center justify-center bg-blush"
      >
        <Gift className="size-14 text-ribbon" strokeWidth={2} />
      </div>
    </section>
  );
}