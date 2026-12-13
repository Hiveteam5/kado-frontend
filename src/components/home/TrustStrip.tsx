import {
  Camera,
  Gift,
  ShieldCheck,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface TrustItem {
  icon: LucideIcon;
  title: string;
  text: string;
}

const ITEMS: TrustItem[] = [
  { icon: Truck, title: "توصيل لحد الباب", text: "بغزة وبالموعد" },
  { icon: ShieldCheck, title: "دفع آمن من برّا", text: "تحويل بنكي أو محفظة" },
  { icon: Camera, title: "صورة لحظة التسليم", text: "بتشوفو فرحتهم" },
  { icon: Gift, title: "هدايا لكل مناسبة", text: "ورد، حلويات، كيك وأكثر" },
];

export function TrustStrip() {
  return (
    <ul className="grid grid-cols-2 overflow-hidden rounded-3xl bg-white lg:grid-cols-4">
      {ITEMS.map(({ icon: Icon, title, text }, index) => (
        <li
          key={title}
          className={cn(
            "flex flex-col items-start gap-3 border-blush p-4 min-[420px]:flex-row min-[420px]:items-center min-[420px]:gap-4 min-[420px]:p-5",
            index % 2 === 1 && "border-s",
            index < 2 && "border-b lg:border-b-0",
            index > 0 && "lg:border-s",
          )}
        >
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-blush text-ribbon md:size-12">
            <Icon className="size-6" strokeWidth={2} aria-hidden="true" />
          </span>

          <div className="flex flex-col gap-0.5">
            <h3 className="text-base font-bold leading-6 text-ribbon md:text-[17px]">
              {title}
            </h3>
            <p className="text-sm leading-5 text-soft">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}