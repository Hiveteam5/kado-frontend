import { Quote } from "lucide-react";
import type { DeliveredMessage } from "@/lib/mock-messages";

interface DeliveredMessagesProps {
  messages: DeliveredMessage[];
}

export function DeliveredMessages({ messages }: DeliveredMessagesProps) {
  return (
    <section
      aria-labelledby="messages-title"
      className="mt-6 flex flex-col gap-5"
    >
      <div className="flex flex-wrap items-center gap-3">
        <h2
          id="messages-title"
          className="font-display text-3xl leading-tight text-ribbon md:text-[38px]"
        >
          رسائل وصلت
        </h2>
        
      </div>

      <ul className="grid gap-4 md:grid-cols-3 md:gap-5">
        {messages.map((m) => (
          <li
            key={m.id}
            className="flex flex-col gap-4 rounded-3xl border border-blush bg-white p-6"
          >
            <Quote
              className="size-7 text-ribbon"
              strokeWidth={2}
              aria-hidden="true"
            />
            <p className="text-[17px] leading-7 text-cocoa">{m.text}</p>
            <p className="mt-auto text-sm text-soft">
              {m.sender} · {m.from}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}