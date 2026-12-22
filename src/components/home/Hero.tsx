import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

import { Container } from "@/components/layout/Container";

/* ⚠ اصدّري صورة الهيرو من فيجما (الطبقة image 1) كـ WebP وحطيها بهالمسار */
import heroImage from "@/assets/hero-gifts.jpg";

/* هالة كريمية حول النص بالموبايل بس، عشان يقرأ فوق الصورة بدون ما نخبّيها */
const MOBILE_TEXT_GLOW =
  "max-md:[text-shadow:0_0_14px_var(--color-cream),0_0_6px_var(--color-cream)]";

export function Hero() {
  return (
    <section
      aria-label="كادو"
      /* -mt = ارتفاع الهيدر العائم (88 / 96)، عشان الهيرو يطلع تحته */
      className="relative isolate -mt-[88px] overflow-hidden bg-cream text-ribbon xl:-mt-[96px]"
    >
      {/* الصورة: خلفية كاملة بالموبايل، وعلى اليسار بالديسكتوب وبتخفت نحو النص.
          object-[20%_center] بالموبايل بتظهر الجزء اليساري من الصورة.
          لإظهار جزء ثاني غيّري 20% (0% = أقصى اليسار، 100% = أقصى اليمين) */}
      <img
        src={heroImage}
        alt="علبة هدية بشريطة عنّابية مع عطر وساعة وورد"
        fetchPriority="high"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[20%_center] md:inset-y-0 md:left-0 md:right-auto md:w-[62%] md:object-left md:[mask-image:linear-gradient(to_right,#000_50%,transparent)] md:[-webkit-mask-image:linear-gradient(to_right,#000_50%,transparent)]"
      />

      {/* طبقة كريمية بالموبايل: الصورة بتبان تحت النص كخلفية باهتة وبتذوب بالصفحة تحت.
          لتوضيح الصورة أكتر قلّلي via-cream/60 (مثلاً /45)، ولتخفيتها زيديه */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-cream/40 via-cream/60 to-cream md:hidden"
      />

      {/* ذوبان أسفل الهيرو بالكريمي (ديسكتوب) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] hidden h-56 bg-linear-to-b from-transparent to-cream md:block"
      />

      {/* بالموبايل النص بيبدأ من فوق تحت الهيدر (pt-32 = ارتفاع الهيدر + فراغ)، والارتفاع من المحتوى */}
      <Container className="relative z-10 flex min-h-[560px] items-start pb-12 pt-32 md:min-h-[600px] md:justify-start md:pb-44 md:pt-32 xl:pt-36">
        {/* items-start في RTL بتخلي كل شيء محاذى لليمين */}
        <div className="flex w-full max-w-md flex-col items-start gap-5 text-start">
          <p
            className={`flex items-center gap-3 text-sm font-medium text-soft ${MOBILE_TEXT_GLOW}`}
          >
            هدايا مختارة لأهلك بغزة
            <span className="h-px w-10 bg-line" aria-hidden="true" />
          </p>

          <h1 className="font-display text-5xl leading-[1.1] text-ribbon md:text-7xl lg:text-8xl">
            من بعيد
            <br />
            بس قريب<span className="text-line"></span>
          </h1>


          <p
            className={`max-w-[24rem] text-balance text-base font-medium leading-9 text-cocoa md:text-lg ${MOBILE_TEXT_GLOW}`}
          >
            ابعت هدية لأهلك بغزة من أي بلد بالعالم. بتختار، بتدفع، ونوصلها
            بالموعد مع صورة لحظة التسليم.
          </p>

          {/* الزرين جنب بعض دايماً، وبينزلوا لسطرين بس لو الشاشة ضيقة كتير (flex-wrap) */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <a
              href="#gifts"
              className="group/cta inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ribbon px-5 text-base font-bold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-cocoa hover:shadow-xl active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ribbon sm:px-7"
            >
              تصفّح الهدايا
              <ArrowLeft
                className="size-5 transition-transform duration-200 group-hover/cta:-translate-x-1"
                aria-hidden="true"
              />
            </a>
            <Link
              to="/how-it-works"
              className="inline-flex h-12 items-center justify-center rounded-full border border-cream-deep bg-cream-light/80 px-4 text-base font-bold text-ribbon backdrop-blur-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ribbon sm:px-6"
            >
              كيف بتشتغل كادو؟
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}