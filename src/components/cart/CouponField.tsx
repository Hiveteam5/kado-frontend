import { TicketPercent } from "lucide-react";

/* الـ API ما فيه كوبونات لسا (discount_ils دايماً "0.00")، فالخانة معطّلة.
   لما ينزل endpoint الكوبون: بنفعّل الحقل ونمرّر onApply. */
export function CouponField() {
  return (
    <section
      aria-label="كود الخصم"
      className="flex flex-col gap-3 rounded-3xl border border-line bg-white p-5"
    >
      <h2 className="flex items-center gap-2 text-base font-bold text-ribbon">
        <TicketPercent className="size-5" strokeWidth={2} aria-hidden="true" />
        عندك كود خصم؟
      </h2>

      <div className="flex gap-2">
        <input
          type="text"
          disabled
          aria-label="كود الخصم"
          placeholder="اكتب الكود"
          className="h-12 min-w-0 flex-1 rounded-full border border-line bg-mist px-4 text-base text-cocoa placeholder:text-soft disabled:cursor-not-allowed disabled:opacity-60"
        />
        <button
          type="button"
          disabled
          className="h-12 shrink-0 rounded-full bg-ribbon px-5 font-bold text-white disabled:opacity-50"
        >
          تطبيق
        </button>
      </div>

      <p className="text-sm text-soft">أكواد الخصم رح تتفعّل قريباً.</p>
    </section>
  );
}