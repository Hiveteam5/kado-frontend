import { Camera, Gift, ShieldCheck, Truck, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface TrustItem {
  icon: LucideIcon;
  title: string;
  text: string;
}

const ITEMS: TrustItem[] = [
  { icon: Truck, title: "توصيل لحد الباب", text: "بغزة وبالموعد" },
  {
    icon: ShieldCheck,
    title: "دفع آمن من برّا",
    text: "تحويل بنكي أو محفظة",
  },
  { icon: Camera, title: "صورة لحظة التسليم", text: "بتشوفو فرحتهم" },
  { icon: Gift, title: "هدايا لكل مناسبة", text: "ورد، حلويات، كيك وأكثر" },
];

export function TrustStrip() {
  return (
    <section aria-label="ليش كادو" className="rounded-3xl bg-white p-5 md:p-0">
      <ul className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4 md:gap-0">
        {ITEMS.map(({ icon: Icon, title, text }, index) => (
          <li
            key={title}
            className={cn(
              "flex min-w-0 flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4",
              "md:justify-center md:border-s md:border-blush md:px-6 md:py-6",
              index === 0 && "md:border-s-0",
            )}
          >
            <span
              aria-hidden="true"
              className="flex size-12 shrink-0 items-center justify-center rounded-full bg-blush text-ribbon"
            >
              <Icon className="size-6" strokeWidth={2} />
            </span>
            <div className="min-w-0">
              <p className="text-[17px] font-bold leading-6 text-ribbon">
                {title}
              </p>
              <p className="text-sm leading-5 text-soft">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
