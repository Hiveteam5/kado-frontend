import { Gift } from "lucide-react";
import { Link } from "react-router-dom";

export function ProductNotFound() {
  return (
    <section
      aria-labelledby="not-found-title"
      className="mx-auto flex w-full max-w-[560px] flex-col items-center gap-5 rounded-3xl border border-line bg-white px-6 py-10 text-center md:px-10 md:py-12"
    >
      <span className="flex size-[88px] items-center justify-center rounded-full bg-blush text-ribbon">
        <Gift className="size-10" strokeWidth={2} aria-hidden="true" />
      </span>

      <h1
        id="not-found-title"
        className="font-display text-3xl leading-tight text-ribbon md:text-[34px]"
      >
        هالهدية مش متوفرة هلأ
      </h1>

      <p className="max-w-[400px] leading-7 text-soft">
        يمكن انحذفت، أو المتجر موقَّفها مؤقتاً. شوف هدايا ثانية بتعجبك.
      </p>

      <div className="flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex h-12 items-center rounded-full bg-ribbon px-6 font-bold text-white transition-colors hover:bg-cocoa"
        >
          ارجع للرئيسية
        </Link>

        <Link
          to="/"
          className="inline-flex h-12 items-center rounded-full border-2 border-ribbon px-6 font-bold text-ribbon transition-colors hover:bg-blush"
        >
          تصفّح الهدايا
        </Link>
      </div>
    </section>
  );
}