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



// أيقونات الهدايا الخفيفة بالخلفية (مواقعها بالنسبة المئوية من الصفحة)

const GIFTS = [

{ top: "7%", left: "62%", size: 26, rotate: 0 },

{ top: "11%", left: "18%", size: 38, rotate: 12 },

{ top: "26%", left: "84%", size: 34, rotate: 12 },

{ top: "33%", left: "7%", size: 28, rotate: -10 },

{ top: "45%", left: "91%", size: 26, rotate: 10 },

{ top: "61%", left: "12%", size: 44, rotate: -10 },

{ top: "76%", left: "87%", size: 38, rotate: 10 },

{ top: "87%", left: "36%", size: 28, rotate: -8 },

];



// حدّ الموجة الوردية، مرسوم من تصميم الدخول (مساحة 700×900)

const BLOB_PATH =

"M0 0H381C383 7 392 27 395 40C398 53 398 67 399 80C400 93 399 107 398 120C397 133 396 147 395 160C394 173 393 187 393 200C393 213 392 227 393 240C394 253 394 267 398 280C402 293 407 307 414 320C421 333 429 347 440 360C451 373 468 387 482 400C496 413 512 427 527 440C542 453 559 467 574 480C589 493 602 507 615 520C628 533 641 547 650 560C659 573 665 587 670 600C675 613 678 627 679 640C680 653 680 667 677 680C674 693 669 707 661 720C653 733 644 747 630 760C616 773 597 787 578 800C559 813 535 827 517 840C499 853 481 870 470 880C459 890 453 897 450 900H0Z";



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

<main className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-mist px-4 py-16 text-ribbon">

{/* الموجة الوردية */}

<svg

aria-hidden="true"

viewBox="0 0 700 900"

preserveAspectRatio="none"

className="absolute left-0 top-0 h-full w-[55%]"

>

<path className="fill-blush" d={BLOB_PATH} />

</svg>



{/* أيقونات الهدايا */}

{GIFTS.map((g, i) => (

<Gift

key={i}

aria-hidden="true"

strokeWidth={1.5}

className="absolute text-ribbon/15"

style={{

top: g.top,

left: g.left,

width: g.size,

height: g.size,

transform: `rotate(${g.rotate}deg)`,

}}

/>

))}



<img

src={logo}

alt="كادو"

className="absolute left-5 top-4 w-28 lg:left-8 lg:top-5 lg:w-[165px]"

/>



<div className="relative w-full max-w-[432px] text-center">

<h1 className="font-display text-4xl font-normal leading-tight text-ribbon lg:text-[44px]">

أهلاً فيك بكادو

</h1>

<p className="mt-2 text-sm leading-relaxed text-soft">

سجّل دخولك بنقرة وحدة بحساب Google

</p>



<div className="mt-10">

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



<p className="mt-6 text-xs leading-[1.7] text-soft">

لما تكمّل، إنت موافق على <span className="font-bold text-ribbon">الشروط</span> و{" "}

<span className="font-bold text-ribbon">سياسة الخصوصية</span>

</p>

<p className="mt-3 text-xs text-soft">© 2026 كادو. كل الحقوق محفوظة.</p>

</div>

</main>

);
}