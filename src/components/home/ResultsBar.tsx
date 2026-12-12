import { ChevronDown } from "lucide-react";
import { SORT_OPTIONS, type SortKey } from "@/config/sort";

interface ResultsBarProps {
  total: number;
  sort: SortKey;
  onSortChange: (value: SortKey) => void;
  hasFilters: boolean;
  onClearFilters: () => void;
}

export function ResultsBar({
  total,
  sort,
  onSortChange,
  hasFilters,
  onClearFilters,
}: ResultsBarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <p className="text-[17px] font-bold text-cocoa" aria-live="polite">
          {total} هدية
        </p>

        {hasFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="text-sm font-bold text-ribbon underline underline-offset-4"
          >
            مسح الفلاتر
          </button>
        )}
      </div>

      <label className="relative flex items-center">
        <span className="sr-only">ترتيب الهدايا</span>
        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value as SortKey)}
                     className="h-11 appearance-none rounded-full border border-line bg-white pe-10 ps-5 text-[15px] font-bold text-cocoa"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute end-4 size-4 text-ribbon"
          strokeWidth={2}
          aria-hidden="true"
        />
      </label>
    </div>
  );
}