import { ArrowLeft, Heart, MapPin } from "lucide-react";
import basketPhoto from "@/assets/hero/hero-basket.jpg";
import { GiftBow } from "@/components/home/GiftBow";
import { StitchedRibbon } from "@/components/home/StitchedRibbon";

interface HeroDelivery {
  basketPhoto: string;
  place: string;
  sender: string;
  message: string;
}

/* مثال للعرض فقط: مش تسليم حقيقي */
const SAMPLE_DELIVERY: HeroDelivery = {
  basketPhoto,
  place: "وصلت · غزة",
  sender: "محمد · إسطنبول",
  message: "كل سنة وانتي أحلى شي بحياتي يمّا.",
};

interface HeroBannerProps {
  onSendClick?: () => void;
}

export function HeroBanner({ onSendClick }: HeroBannerProps) {
  const d = SAMPLE_DELIVERY;

  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden rounded-[32px] bg-ribbon lg:flex lg:h-[640px]"
    >
      <StitchedRibbon className="bottom-0 h-[90px] lg:h-[130px]" />

      <div className="relative z-10 flex flex-col items-start gap-5 p-6 pb-32 md:p-10 md:pb-36 lg:w-1/2 lg:justify-center lg:p-14 lg:pb-36">
        <span className="inline-flex items-center gap-2 rounded-full bg-blush px-4 py-2 text-sm font-bold text-ribbon">
          <MapPin className="size-4" strokeWidth={2} aria-hidden="true" />
          كادو بتقرب المسافات 
        </span>

        <h1
          id="hero-title"
          className="font-display text-6xl leading-[1.1] text-white lg:text-[88px]"
        >
          من بعيد،
          <br />
          بس قريب
          <Heart
            className="motion-heartbeat ms-3 inline size-[0.6em] translate-y-[0.14em] -rotate-12 fill-blush text-blush"
            strokeWidth={2}
            aria-hidden="true"
          />
        </h1>

        <p className="max-w-[520px] text-[19px] leading-8 text-blush">
          المسافة ما بتمنع الفرحة. اختار هدية، واكتب كلمتين من قلبك، وكادو
          بتوصلها لأهلك وبتبعتلك صورة لحظة التسليم.
        </p>

        <button
          type="button"
          onClick={onSendClick}
          className="inline-flex h-14 items-center gap-3 rounded-full bg-blush px-8 text-lg font-bold text-ribbon transition-colors hover:bg-white"
        >
          ابعث كادو
          <ArrowLeft className="size-5" strokeWidth={2} aria-hidden="true" />
        </button>

        {/* موبايل وتابلت: كرت تسليم صغير */}
        <div className="motion-float mt-2 flex items-center gap-3 rounded-2xl bg-white p-3 pe-5 lg:hidden">
          <img
            src={d.basketPhoto}
            alt=""
            className="size-16 rounded-xl object-cover"
          />
          <div className="flex flex-col gap-0.5">
            <span className="text-xs font-bold text-ribbon">{d.place}</span>
            <span className="text-sm leading-5 text-cocoa">{d.message}</span>
            <span className="text-xs text-soft">{d.sender}</span>
          </div>
        </div>
      </div>

      {/* ديسكتوب: صورة التسليم + كرت الرسالة */}
      <div className="relative hidden flex-1 lg:block" aria-hidden="true">
        <span className="absolute left-[6%] top-14 size-[440px] rounded-full bg-white/10" />

        <figure className="motion-float absolute left-[12%] top-20 z-10 w-[300px] -rotate-3 rounded-[28px] bg-white p-3 shadow-xl">
          <GiftBow className="absolute left-0 top-0 z-20 w-36 -translate-x-[38%] -translate-y-[42%] -rotate-[24deg] text-blush drop-shadow-lg" />

          <img
            src={d.basketPhoto}
            alt=""
            className="aspect-[4/5] w-full rounded-2xl object-cover"
          />

          <span className="absolute start-6 top-8 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-sm font-bold text-ribbon shadow">
            <MapPin className="size-4" strokeWidth={2} />
            {d.place}
          </span>
        </figure>

        <blockquote className="motion-float-slow absolute bottom-28 left-[38%] z-10 w-[270px] rotate-2 rounded-2xl bg-white p-4 shadow-xl">
          <p className="text-xs text-soft">من {d.sender}</p>
          <p className="mt-1 text-lg font-bold leading-7 text-cocoa">
            «{d.message}»
          </p>
          <p className="mt-2 flex items-center gap-1.5 text-xs text-soft">
            <Heart
              className="size-4 fill-ribbon text-ribbon"
              strokeWidth={2}
            />
            كلمتين من قلبك
          </p>
        </blockquote>
      </div>
    </section>
  );
}