import { Quote } from "lucide-react";
import { Link } from "react-router-dom";
import type { DeliveredMessage } from "@/lib/mock-messages";

interface DeliveredMessagesProps {
  messages: DeliveredMessage[];
  /** [تعديل] رابط "شوف كل الرسائل". بيظهر بس إذا انمرّر (ما في صفحة له لسا، فما بنعرض رابط ميت) */
  viewAllHref?: string;
}

export function DeliveredMessages({
  messages,
  viewAllHref,
}: DeliveredMessagesProps) {
  return (
    <section
      aria-labelledby="messages-title"
      className="mt-6 flex flex-col gap-5"
    >
      {/* [تعديل] العنوان على اليمين والرابط على اليسار، زي التصميم */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2
          id="messages-title"
          className="font-display text-3xl leading-tight text-ribbon md:text-[38px]"
        >
          رسائل وصلت
        </h2>
        {viewAllHref && (
          <Link
            to={viewAllHref}
            className="text-sm font-bold text-ribbon underline underline-offset-4 hover:text-cocoa"
          >
            شوف كل الرسائل
          </Link>
        )}
      </div>

      <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
        {messages.map((m) => (
          <li key={m.id} className="group h-full">
            {/* [تعديل] الكرت أبيض صافي (كان تدرّج لـ mist وردي)، فبيناسب البالتة الدافئة وتصميم المصممة */}
            <article className="kado-card-glow relative flex h-full flex-col justify-between gap-5 overflow-hidden rounded-3xl border border-blush/90 bg-white p-6 text-start transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-ribbon/35 hover:shadow-xl">
              {/* لمسة ضوئية ناعمة في الزاوية عند التحويم */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -left-12 size-28 rounded-full bg-blush/30 blur-2xl transition-all duration-300 group-hover:scale-125 group-hover:bg-blush/50"
              />

              <div className="relative z-10 flex flex-col gap-3.5">
                {/* [تعديل] علامة الاقتباس وردي ناعم زي التصميم */}
                <Quote
                  className="size-7 text-blush transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3 group-hover:text-ribbon/70"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <p className="text-base leading-7 font-medium text-cocoa md:text-[17px]">
                  «{m.text}»
                </p>
              </div>

              <div className="relative z-10 pt-2">
                <div className="text-sm font-bold text-ribbon/90">
                  <span>{m.sender}</span>
                  <span className="mx-1.5 font-normal text-soft">·</span>
                  <span className="font-normal text-soft">{m.from}</span>
                </div>
                <span
                  aria-hidden="true"
                  className="mt-2 block h-0.5 w-6 rounded-full bg-blush transition-all duration-300 group-hover:w-14 group-hover:bg-ribbon/60"
                />
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}