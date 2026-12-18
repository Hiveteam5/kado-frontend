import { Eye, Gift } from "lucide-react";
import { cn } from "@/lib/utils";
import type { GiftOptions } from "@/types/checkout";
import { CheckoutSection } from "./CheckoutSection";

export const GIFT_MESSAGE_MAX = 300; // حد الـ API

interface ToggleRowProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

function ToggleRow({
  icon,
  title,
  description,
  checked,
  onChange,
}: ToggleRowProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blush text-ribbon">
        {icon}
      </span>

      <div className="min-w-0 flex-1">
        <p className="font-bold text-cocoa">{title}</p>
        <p className="text-sm text-soft">{description}</p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={title}
        onClick={() => onChange(!checked)}
        className={cn(
          "flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ribbon",
          checked ? "justify-end bg-ribbon" : "justify-start bg-line",
        )}
      >
        <span className="size-5 rounded-full bg-white shadow" />
      </button>
    </div>
  );
}

interface GiftOptionsCardProps {
  value: GiftOptions;
  onChange: (value: GiftOptions) => void;
}

export function GiftOptionsCard({ value, onChange }: GiftOptionsCardProps) {
  return (
    <CheckoutSection title="كلمة مع الهدية">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="gift-message" className="sr-only">
          كلمة مع الهدية
        </label>
        <textarea
          id="gift-message"
          rows={4}
          maxLength={GIFT_MESSAGE_MAX}
          value={value.message}
          placeholder="اكتب شي من القلب..."
          onChange={(e) => onChange({ ...value, message: e.target.value })}
          className="w-full resize-none rounded-xl border border-line bg-white p-4 text-base leading-7 text-cocoa placeholder:text-soft focus-visible:outline-2 focus-visible:outline-ribbon"
        />
        <p className="flex justify-between gap-3 text-sm text-soft">
          <span>بتنطبع على كرت الهدية · حد {GIFT_MESSAGE_MAX} حرف</span>
          <span aria-live="polite">
            {value.message.length}/{GIFT_MESSAGE_MAX}
          </span>
        </p>
      </div>

      <div className="flex flex-col gap-4 border-t border-blush pt-4">
        <ToggleRow
          icon={<Eye className="size-5" strokeWidth={2} aria-hidden="true" />}
          title="هدية مجهولة"
          description="ما منحكي للمستلم مين بعتها."
          checked={value.isAnonymous}
          onChange={(isAnonymous) => onChange({ ...value, isAnonymous })}
        />
        <ToggleRow
          icon={<Gift className="size-5" strokeWidth={2} aria-hidden="true" />}
          title="مفاجأة"
          description="ما منتصل فيه قبل، منتواصل مع حدا قريب منه."
          checked={value.isSurprise}
          onChange={(isSurprise) => onChange({ ...value, isSurprise })}
        />
      </div>
    </CheckoutSection>
  );
}