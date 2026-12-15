import { useState } from "react";
import { Navigate, useSearchParams } from "react-router-dom";
import { Gift } from "lucide-react";
import logo from "@/assets/kado-logo.png";
import { GoogleButton } from "@/components/auth/GoogleButton";
import { useAuth } from "@/hooks/useAuth";

// نقبل مسارات داخلية فقط، عشان ما حدا يحوّلنا لموقع ثاني
function safeNext(raw: string | null): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) return "/";
  return raw;
}

type GiftSpot = {
  top: string;
  left: string;
  size: number;
  rotate: number;
};

// موبايل: top بالبكسل (القسم الوردي ارتفاعه 256px)، left نسبة من العرض
const MOBILE_GIFTS: GiftSpot[] = [
  { top: "58px", left: "18%", size: 24, rotate: 0 },
  { top: "40px", left: "91%", size: 20, rotate: 0 },
  { top: "192px", left: "11%", size: 20, rotate: 0 },
  { top: "190px", left: "83%", size: 16, rotate: 0 },
];

// تابليت وديسكتوب: نسب مئوية من الصفحة كلها
const DESKTOP_GIFTS: GiftSpot[] = [
  { top: "7%", left: "62%", size: 26, rotate: 0 },
  { top: "11%", left: "18%", size: 38, rotate: 12 },
  { top: "26%", left: "84%", size: 34, rotate: 12 },
  { top: "33%", left: "7%", size: 28, rotate: -10 },
  { top: "45%", left: "91%", size: 26, rotate: 10 },
  { top: "61%", left: "12%", size: 44, rotate: -10 },
  { top: "76%", left: "87%", size: 38, rotate: 10 },
  { top: "87%", left: "36%", size: 28, rotate: -8 },
];

// حدّ الموجة الوردية (تابليت وديسكتوب)، مرسوم من تصميم الدخول (مساحة 700×900)
const BLOB_PATH =
  "M0 0H381C383 7 392 27 395 40C398 53 398 67 399 80C400 93 399 107 398 120C397 133 396 147 395 160C394 173 393 187 393 200C393 213 392 227 393 240C394 253 394 267 398 280C402 293 407 307 414 320C421 333 429 347 440 360C451 373 468 387 482 400C496 413 512 427 527 440C542 453 559 467 574 480C589 493 602 507 615 520C628 533 641 547 650 560C659 573 665 587 670 600C675 613 678 627 679 640C680 653 680 667 677 680C674 693 669 707 661 720C653 733 644 747 630 760C616 773 597 787 578 800C559 813 535 827 517 840C499 853 481 870 470 880C459 890 453 897 450 900H0Z";

type GiftDecorProps = {
  spots: GiftSpot[];
  className: string;
};

function GiftDecor({ spots, className }: GiftDecorProps) {
  return (
    <>
      {spots.map((g, i) => (
        <Gift
          key={i}
          aria-hidden="true"
          strokeWidth={1.5}
          className={`absolute ${className}`}
          style={{
            top: g.top,
            left: g.left,
            width: g.size,
            height: g.size,
            transform: `rotate(${g.rotate}deg)`,
          }}
        />
      ))}
    </>
  );
}

export function LoginPage() {
  const [params] = useSearchParams();
  const { session, isBlocked, signInWithGoogle, signOut } = useAuth();
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  const next = safeNext(params.get("next"));

  if (session && !isBlocked) {
    return <Navigate to={next} replace />;
  }

  const handleGoogle = async () => {
    setFailed(false);
    setLoading(true);
    try {
      await signInWithGoogle(window.location.origin + next);
    } catch {
      setFailed(true);
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden bg-blush text-ribbon md:bg-mist">
      {/* تابليت وديسكتوب: الموجة الوردية */}
      <svg
        aria-hidden="true"
        viewBox="0 0 700 900"
        preserveAspectRatio="none"
        className="absolute left-0 top-0 hidden h-full w-[55%] md:block"
      >
        <path className="fill-blush" d={BLOB_PATH} />
      </svg>

      {/* أيقونات الهدايا */}
      <GiftDecor spots={MOBILE_GIFTS} className="text-ribbon/20 md:hidden" />
      <GiftDecor spots={DESKTOP_GIFTS} className="hidden text-ribbon/15 md:block" />

      {/* اللوجو: وسط القسم الوردي بالموبايل، وزاوية يسار فوق بالتابليت والديسكتوب */}
      <img
        src={logo}
        alt="كادو"
        className="absolute left-1/2 top-[92px] z-10 w-[186px] -translate-x-1/2 md:left-8 md:top-5 md:w-[165px] md:translate-x-0"
      />

      {/* موبايل: القسم الوردي فوق الورقة */}
      <div className="h-64 shrink-0 md:hidden" />

      {/* المحتوى: ورقة بالموبايل، ووسط الصفحة بالتابليت والديسكتوب */}
      <div className="relative flex flex-1 flex-col rounded-t-[40px] bg-mist px-6 pb-6 pt-12 text-center md:items-center md:justify-center md:rounded-none md:bg-transparent md:p-16">
        <div className="w-full max-w-[432px]">
          <h1 className="font-display text-4xl font-normal leading-tight text-ribbon md:text-[44px]">
            أهلاً فيك بكادو
          </h1>
          <p className="mt-2 text-base leading-relaxed text-soft md:text-sm">
            سجّل دخولك بنقرة وحدة بحساب Google
            <span className="md:hidden">، وتابع وصول هديتك.</span>
          </p>

          <div className="mt-8 md:mt-10">
            <GoogleButton onClick={handleGoogle} loading={loading} />
          </div>

          {failed && (
            <p role="alert" className="mt-4 text-sm text-ribbon">
              ما قدرنا نفتح Google هلأ، جرّب مرة ثانية.
            </p>
          )}

          {isBlocked && (
            <div role="alert" className="mt-4 rounded-2xl bg-white p-4 text-sm text-ribbon">
              <p className="font-bold">هالحساب موقوف.</p>
              <button
                type="button"
                onClick={signOut}
                className="mt-1 cursor-pointer font-bold underline"
              >
                جرّب حساب ثاني
              </button>
            </div>
          )}

          <p className="mt-8 text-sm leading-[1.7] text-soft md:mt-6 md:text-xs">
            لما تكمّل، إنت موافق على{" "}
            <span className="font-bold text-ribbon underline">الشروط</span> و{" "}
            <span className="font-bold text-ribbon underline">سياسة الخصوصية</span>
          </p>
        </div>

        <p className="mt-auto pt-10 text-sm text-soft md:mt-3 md:pt-0 md:text-xs">
          © 2026 كادو. كل الحقوق محفوظة.
        </p>
      </div>
    </main>
  );
}