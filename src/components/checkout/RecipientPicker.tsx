import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Recipient } from "@/types/checkout";
import { CheckoutSection } from "./CheckoutSection";

interface RecipientPickerProps {
  recipients: Recipient[];
  selectedId: number | null;
  isNewSelected: boolean;
  onSelect: (id: number) => void;
  onNew: () => void;
}

export function RecipientPicker({
  recipients,
  selectedId,
  isNewSelected,
  onSelect,
  onNew,
}: RecipientPickerProps) {
  return (
    <CheckoutSection
      title="لمين الهدية؟"
      action={
        <button
          type="button"
          onClick={onNew}
          aria-pressed={isNewSelected}
          className={cn(
            "inline-flex h-10 items-center gap-1.5 rounded-full border px-4 text-sm font-bold transition-colors",
            isNewSelected
              ? "border-ribbon bg-ribbon text-white"
              : "border-line text-ribbon hover:bg-mist",
          )}
        >
          <Plus className="size-4" strokeWidth={2.5} aria-hidden="true" />
          مستلم جديد
        </button>
      }
    >
      <div
        role="radiogroup"
        aria-label="المستلمين المحفوظين"
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
      >
        {recipients.map((recipient) => {
          const checked = !isNewSelected && recipient.id === selectedId;
          const subtitle = [recipient.relation, recipient.area.name]
            .filter(Boolean)
            .join(" · ");

          return (
            <label
              key={recipient.id}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-2xl border-2 p-3 transition-colors has-focus-visible:ring-2 has-focus-visible:ring-ribbon/40",
                checked
                  ? "border-ribbon bg-mist"
                  : "border-line hover:border-ribbon/50",
              )}
            >
              <input
                type="radio"
                name="recipient"
                checked={checked}
                onChange={() => onSelect(recipient.id)}
                className="sr-only"
              />

              <span
                aria-hidden="true"
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center rounded-full font-display text-lg",
                  checked ? "bg-ribbon text-white" : "bg-blush text-ribbon",
                )}
              >
                {recipient.name.trim().charAt(0)}
              </span>

              <span className="min-w-0 flex-1">
                <span className="block truncate font-bold text-cocoa">
                  {recipient.name}
                </span>
                {subtitle && (
                  <span className="block truncate text-sm text-soft">
                    {subtitle}
                  </span>
                )}
              </span>

              <span
                aria-hidden="true"
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-full border-2",
                  checked ? "border-ribbon" : "border-line",
                )}
              >
                {checked && <span className="size-2.5 rounded-full bg-ribbon" />}
              </span>
            </label>
          );
        })}
      </div>
    </CheckoutSection>
  );
}