import { CalendarDays, Info, Zap } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  DELIVERY_SLOTS,
  deliveryWindow,
  formatShortDate,
  isDeliveryDateValid,
  quickDays,
} from "@/lib/delivery";
import { cn } from "@/lib/utils";
import type { DeliveryChoice } from "@/types/checkout";
import { CheckoutSection } from "./CheckoutSection";

interface ChipProps {
  active: boolean;
  onClick: () => void;
  className?: string;
  children: React.ReactNode;
}

function Chip({ active, onClick, className, children }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "flex flex-col items-center justify-center rounded-xl border-2 px-2 py-2 text-center transition-colors",
        active
          ? "border-ribbon bg-ribbon text-white"
          : "border-line bg-white text-ribbon hover:border-ribbon/50",
        className,
      )}
    >
      {children}
    </button>
  );
}

interface DeliveryScheduleProps {
  value: DeliveryChoice;
  onChange: (value: DeliveryChoice) => void;
}

export function DeliverySchedule({ value, onChange }: DeliveryScheduleProps) {
  const days = useMemo(() => quickDays(), []);
  const range = useMemo(() => deliveryWindow(), []);
  const [customOpen, setCustomOpen] = useState(false);

  // تاريخ محفوظ من زمان (صار بالماضي أو برّا الـ 30 يوم): بنرجّعه "أقرب وقت"
  useEffect(() => {
    if (value.date && !isDeliveryDateValid(value.date)) {
      onChange({ ...value, date: null });
    }
  }, [value, onChange]);

  const isQuick =
    value.date === null || days.some((d) => d.iso === value.date);
  const customActive = !isQuick;
  const showCustomInput = customOpen || customActive;

  const pickDate = (date: string | null) => {
    setCustomOpen(false);
    onChange({ ...value, date });
  };

  return (
    <CheckoutSection title="موعد التوصيل">
      <div className="grid grid-cols-3 gap-2 md:grid-cols-6">
        <Chip active={value.date === null} onClick={() => pickDate(null)}>
          <Zap className="mb-0.5 size-5" strokeWidth={2} aria-hidden="true" />
          <span className="text-sm font-bold">أقرب وقت</span>
        </Chip>

        {days.map((day) => (
          <Chip
            key={day.iso}
            active={value.date === day.iso}
            onClick={() => pickDate(day.iso)}
          >
            <span className="text-xs">{day.label}</span>
            <span className="text-xl font-bold leading-tight">{day.day}</span>
          </Chip>
        ))}

        <Chip
          active={customActive}
          onClick={() => setCustomOpen((open) => !open)}
        >
          <CalendarDays
            className="mb-0.5 size-5"
            strokeWidth={2}
            aria-hidden="true"
          />
          <span className="text-sm font-bold">
            {customActive && value.date
              ? formatShortDate(value.date)
              : "تاريخ ثاني"}
          </span>
        </Chip>
      </div>

      {showCustomInput && (
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="delivery-date"
            className="text-sm font-bold text-cocoa"
          >
            اختار التاريخ
          </label>
          <input
            id="delivery-date"
            type="date"
            dir="ltr"
            min={range.min}
            max={range.max}
            value={customActive && value.date ? value.date : ""}
            onChange={(e) => e.target.value && pickDate(e.target.value)}
            className="h-12 w-full rounded-xl border border-line bg-white px-4 text-end text-base text-cocoa focus-visible:outline-2 focus-visible:outline-ribbon md:w-60"
          />
        </div>
      )}

      <div role="group" aria-label="فترة التوصيل" className="grid grid-cols-3 gap-2">
        {DELIVERY_SLOTS.map((slot) => {
          const active = value.slot === slot.value;
          return (
            <button
              key={slot.value}
              type="button"
              aria-pressed={active}
              onClick={() =>
                onChange({ ...value, slot: active ? null : slot.value })
              }
              className={cn(
                "flex flex-col items-center justify-center gap-0.5 rounded-full border-2 px-2 py-2 transition-colors sm:flex-row sm:gap-2",
                active
                  ? "border-ribbon bg-mist text-ribbon"
                  : "border-line bg-white text-soft hover:border-ribbon/50",
              )}
            >
              <span className="font-bold">{slot.label}</span>
              <span className="text-sm">{slot.hours}</span>
            </button>
          );
        })}
      </div>

      <p className="flex items-start gap-2 text-sm text-ribbon">
        <Info className="mt-0.5 size-4 shrink-0" strokeWidth={2} aria-hidden="true" />
        التوصيل داخل غزة خلال الفترة اللي بتختارها.
      </p>
    </CheckoutSection>
  );
}