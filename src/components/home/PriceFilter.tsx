export interface PriceRange {
  min: string;
  max: string;
}

interface PriceFilterProps {
  value: PriceRange;
  onChange: (value: PriceRange) => void;
}

const inputClass =
  "h-10 w-24 rounded-xl border border-line/70 bg-mist/40 px-3 text-center text-[15px] font-bold text-cocoa transition placeholder:font-normal placeholder:text-soft/80 focus:border-ribbon focus:bg-white focus-visible:outline-2 focus-visible:outline-ribbon/40";

export function PriceFilter({ value, onChange }: PriceFilterProps) {
  return (
    <fieldset className="flex flex-wrap items-center gap-2.5 rounded-2xl border border-blush/80 bg-white px-3.5 py-2 shadow-2xs">
      <legend className="sr-only">السعر</legend>
      <span className="text-sm font-bold text-ribbon">السعر (₪)</span>

      <label className="flex items-center gap-1.5 text-sm font-medium text-soft">
        <span>من</span>
        <input
          type="number"
          inputMode="numeric"
          min={0}
          placeholder="0"
          value={value.min}
          onChange={(e) => onChange({ ...value, min: e.target.value })}
          className={inputClass}
        />
      </label>

      <label className="flex items-center gap-1.5 text-sm font-medium text-soft">
        <span>إلى</span>
        <input
          type="number"
          inputMode="numeric"
          min={0}
          placeholder="∞"
          value={value.max}
          onChange={(e) => onChange({ ...value, max: e.target.value })}
          className={inputClass}
        />
      </label>
    </fieldset>
  );
}