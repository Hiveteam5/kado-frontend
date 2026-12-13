import { ArrowLeft, Heart, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

interface MobileHeroCardProps {
  onSendClick?: () => void;
  className?: string;
}

export function MobileHeroCard({ onSendClick, className }: MobileHeroCardProps) {
  return (
    <section
      aria-labelledby="mobile-hero-title"
      // [تعديل] الهيرو صار عمود واحد بدون لوحة الهدية الجانبية: padding موحّد وزوايا 28
      className={cn("overflow-hidden rounded-[28px] bg-ribbon px-5 pb-7 pt-6", className)}
    >
      {/* [تعديل] الشارة: أيقونة موقع قبل النص */}
      <span className="inline-flex items-center gap-1.5 rounded-full bg-blush px-3.5 py-1.5 text-[13.5px] font-bold text-ribbon">
        <MapPin className="size-4" strokeWidth={2} aria-hidden="true" />
        كادو بتقرّب المسافات
      </span>

      {/* [تعديل] العنوان 46px على سطرين + قلب الشعار بعد "قريب" بدل النقطة */}
      <h1
        id="mobile-hero-title"
        className="mb-3 mt-3.5 font-display text-[46px] leading-[1.1] text-white"
      >
        من بعيد،
        <br />
        بس قريب{" "}
        <Heart
          className="inline-block size-10 fill-blush text-blush align-[-0.1em]"
          strokeWidth={2}
          aria-hidden="true"
        />
      </h1>

      {/* [تعديل] نص أوضح بنبرة كادو، بدون صيغة المؤنث */}
      <p className="max-w-[420px] text-base leading-[1.75] text-blush">
        المسافة ما بتمنع الفرحة. اختار هدية، واكتب كلمتين من قلبك، وكادو بتوصلها
        لأهلك وبتبعتلك صورة لحظة التسليم.
      </p>

      {/* [تعديل] الزر بعرض كامل، وردي بنص عنابي */}
      <button
        type="button"
        onClick={onSendClick}
        className="mt-5 inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-full bg-blush px-6 text-base font-bold text-ribbon"
      >
        ابعث كادو
        <ArrowLeft className="size-5" strokeWidth={2} aria-hidden="true" />
      </button>
    </section>
  );
}