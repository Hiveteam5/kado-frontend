import {
  Camera,
  Clock,
  RefreshCw,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

interface TrustItem {
  icon: LucideIcon;
  title: string;
  text: string;
}

const ITEMS: TrustItem[] = [
  {
    icon: ShieldCheck,
    title: "دفع آمن من برّا",
    text: "تحويل بنكي أو محفظة، وبنراجعه يدوياً",
  },
  {
    icon: Clock,
    title: "توصيل بالموعد",
    text: "بتختار اليوم والفترة",
  },
  {
    icon: Camera,
    title: "صورة عند التسليم",
    text: "بتشوف لحظة وصول الهدية",
  },
  {
    icon: RefreshCw,
    title: "استرداد مضمون",
    text: "إذا وصلت غلط، مترجعلك",
  },
];

export function TrustStrip() {
  return (
    <ul className="grid grid-cols-2 gap-3 rounded-3xl border border-blush bg-white p-3 md:grid-cols-4 md:gap-4 md:p-5">
      {ITEMS.map(({ icon: Icon, title, text }) => (
        <li
          key={title}
          className="flex flex-col items-start gap-2.5 rounded-2xl bg-mist/70 p-3 md:p-4"
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-ribbon md:size-11">
            <Icon className="size-5 md:size-6" strokeWidth={2} aria-hidden="true" />
          </span>

          <div className="flex flex-col gap-0.5">
            <h3 className="text-sm font-bold leading-5 text-ribbon md:text-[17px] md:leading-6">
              {title}
            </h3>
            <p className="text-xs leading-5 text-soft md:text-sm">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}