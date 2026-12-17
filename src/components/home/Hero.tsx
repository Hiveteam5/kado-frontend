import { ArrowLeft } from 'lucide-react'
import giftImage from '@/assets/hero-gift.webp'
import ribbonImage from '@/assets/hero-ribbon.webp'

/* نجمة بأربع رؤوس (مثل تصميم فيجما) */
function Sparkle({
  left,
  top,
  size,
  delay = 0,
  tone = 'white',
  desktopOnly = false,
}: {
  left: string
  top: string
  size: number
  delay?: number
  tone?: 'white' | 'blush'
  desktopOnly?: boolean
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      style={{ left, top, animationDelay: `${delay}s` }}
      className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 opacity-80 motion-safe:animate-[twinkle_3.2s_ease-in-out_infinite] ${
        tone === 'white' ? 'fill-[#fffafa]' : 'fill-blush'
      } ${desktopOnly ? 'hidden md:block' : ''}`}
    >
      <path d="M12 0C12 6.6 17.4 12 24 12C17.4 12 12 17.4 12 24C12 17.4 6.6 12 0 12C6.6 12 12 6.6 12 0Z" />
    </svg>
  )
}

/* نجوم على كامل الهيرو (4). left/top نسبة من القسم كله */
const HERO_SPARKLES = [
  { left: '4%',  top: '38%', size: 14, delay: 1.2, tone: 'blush' },
  { left: '47%', top: '18%', size: 22, delay: 0.3, tone: 'white' },
  { left: '45%', top: '78%', size: 20, delay: 0.9, tone: 'white' },
  { left: '75%', top: '4%',  size: 18, delay: 1.0, tone: 'white', desktopOnly: true },
] as const

/* نجمتان حول الصندوق (بتتحرك معه). left/top نسبة من صورة الصندوق */
const BOX_SPARKLES = [
  { left: '116%', top: '22%', size: 24, delay: 0,   tone: 'white' },
  { left: '-8%',  top: '68%', size: 24, delay: 1.4, tone: 'white' },
] as const

export function Hero() {
  return (
    <section
      aria-label="كادو"
      className="relative isolate mb-8 overflow-hidden bg-linear-to-r from-ribbon via-ribbon-deep to-ribbon-deep text-[#fffafa] md:mb-12"
    >
      {/* الشريط: غلاف بيدور حول نقطة عند الصندوق (20% من اليسار) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 origin-[20%_50%] -rotate-[4deg] scale-[1.08] translate-y-1/4"
      >
        <img
          src={ribbonImage}
          alt=""
          className="h-full w-full -scale-x-100 object-cover object-top opacity-90 mix-blend-screen"
        />
      </div>

      {/* طبقة النجوم على كامل الهيرو، فوق الشريط وتحت النص والصندوق */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        {HERO_SPARKLES.map((s, i) => (
          <Sparkle key={i} {...s} />
        ))}
      </div>

      <div className="mx-auto flex max-w-6xl flex-col items-center gap-7 px-6 py-12 md:min-h-[500px] md:flex-row md:justify-between md:gap-10 md:py-6 lg:min-h-[540px]">
        {/* النص */}
        <div className="relative z-10 flex max-w-md flex-col items-center gap-6 text-center md:items-start md:text-start">
          <h1 className="font-display text-5xl leading-[1.1] text-[#fffafa] md:text-7xl">
            من بعيد،
            <br />
            بس قريب.
          </h1>
          <p className="text-balance text-base leading-8 text-blush/90 md:text-lg">
            ابعت هدية لأهلك بغزة من أي بلد بالعالم. بتختار، بتدفع، ونوصلها
            بالموعد مع صورة لحظة التسليم.
          </p>
          <a
            href="#gifts"
            className="group/cta inline-flex h-12 items-center gap-2 rounded-full bg-blush px-7 font-sans text-base font-bold text-ribbon shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-mist hover:shadow-xl active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fffafa]"
          >
            تصفّح الهدايا
            <ArrowLeft
              className="size-5 transition-transform duration-200 group-hover/cta:-translate-x-1"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* صندوق الهدية مع النجمتين */}
        <div className="relative z-10 shrink-0">
          <img
            src={giftImage}
            alt="صندوق هدية بشريطة حمراء"
            width={845}
            height={900}
            className="w-64 drop-shadow-[0_24px_34px_rgba(246,190,199,0.16)] md:w-[370px] lg:w-[460px]"
          />
          {BOX_SPARKLES.map((s, i) => (
            <Sparkle key={i} {...s} />
          ))}
        </div>
      </div>
    </section>
  )
}