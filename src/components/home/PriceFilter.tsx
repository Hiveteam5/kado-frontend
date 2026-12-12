export interface PriceRange {
  min: string;
  max: string;
}

interface PriceFilterProps {
  value: PriceRange;
  onChange: (value: PriceRange) => void;
}

const inputClass =
  "h-11 w-24 rounded-full border border-line bg-white px-4 text-center text-[15px] font-bold text-cocoa placeholder:font-normal placeholder:text-soft";
export function PriceFilter({ value, onChange }: PriceFilterProps) {
  return (
    <fieldset className="flex flex-wrap items-center gap-3">
      <legend className="sr-only">السعر</legend>
      <span className="text-[15px] font-bold text-cocoa">السعر (₪)</span>

      <label className="flex items-center gap-2 text-sm text-soft">
        من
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

      <label className="flex items-center gap-2 text-sm text-soft">
        إلى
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