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
  tone: string;
}

const ITEMS: TrustItem[] = [
  {
    icon: ShieldCheck,
    title: "دفع آمن من برّا",
    text: "تحويل بنكي أو محفظة، وبنراجعه يدوياً",
    tone: "bg-emerald-100 text-emerald-700",
  },
  {
    icon: Clock,
    title: "توصيل بالموعد",
    text: "بتختار اليوم والفترة",
    tone: "bg-[#FFD4CA] text-ribbon",
  },
  {
    icon: Camera,
    title: "صورة عند التسليم",
    text: "بتشوف لحظة وصول الهدية",
    tone: "bg-[#FFD4CA] text-ribbon",
  },
  {
    icon: RefreshCw,
    title: "استرداد مضمون",
    text: "إذا وصلت غلط، مترجعلك",
    tone: "bg-[#FFE6CF] text-orange-700",
  },
];

export function TrustStrip() {
  return (
    // [تعديل] md+: 4 أعمدة والصف أفقي (الأيقونة جنب النص) زي تصميم المصممة
    <ul className="grid grid-cols-2 gap-3 rounded-3xl border border-blush bg-white p-3 md:grid-cols-4 md:gap-4 md:p-6">
      {ITEMS.map(({ icon: Icon, title, text, tone }) => (
        <li
          key={title}
          // [تعديل] موبايل: نفس الكرت العمودي. md+: بدون خلفية داخلية، أيقونة ونص جنب بعض
          className="flex flex-col items-start gap-2.5 rounded-2xl bg-mist/70 p-3 md:flex-row md:items-center md:gap-3.5 md:bg-transparent md:p-0"
        >
          <span
            className={`flex size-10 shrink-0 items-center justify-center rounded-xl md:size-12 ${tone}`}
          >
            <Icon className="size-5 md:size-6" strokeWidth={2} aria-hidden="true" />
          </span>

          <div className="flex min-w-0 flex-col gap-0.5">
            <h3 className="text-sm font-bold leading-5 text-ribbon md:text-base md:leading-6">
              {title}
            </h3>
            <p className="text-xs leading-5 text-soft md:text-[13px]">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}