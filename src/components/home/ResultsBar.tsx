import { ChevronDown, X } from "lucide-react";
import type { ReactNode } from "react";
import { SORT_OPTIONS, type SortKey } from "@/config/sort";

interface ResultsBarProps {
  total: number;
  sort: SortKey;
  onSortChange: (value: SortKey) => void;
  hasFilters: boolean;
  onClearFilters: () => void;
  /** فلاتر إضافية (السعر) بتنعرض بنص الصف */
  children?: ReactNode;
}

export function ResultsBar({
  total,
  sort,
  onSortChange,
  hasFilters,
  onClearFilters,
  children,
}: ResultsBarProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
      <p className="text-[15px] text-soft" aria-live="polite">
        <span className="text-lg font-bold text-ribbon">{total}</span> هدية
      </p>

      {hasFilters && (
        <button
          type="button"
          onClick={onClearFilters}
          className="inline-flex h-9 items-center gap-1.5 rounded-full bg-ribbon ps-4 pe-3 text-sm font-bold text-white transition-colors hover:bg-soft"
        >
          مسح الفلاتر
          <X className="size-4" strokeWidth={2.5} aria-hidden="true" />
        </button>
      )}

      {children}

      <label className="relative ms-auto flex h-11 items-center gap-2 rounded-xl border border-line bg-white ps-4 pe-10 text-[15px]">
        <span className="text-soft">الترتيب:</span>
        <span className="sr-only">ترتيب الهدايا</span>
        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value as SortKey)}
          className="h-full appearance-none bg-transparent pe-2 font-bold text-cocoa focus-visible:outline-2 focus-visible:outline-ribbon"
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