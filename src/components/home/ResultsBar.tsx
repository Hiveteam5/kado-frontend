import { Check, ChevronDown, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { SORT_OPTIONS, type SortKey } from "@/config/sort";
import { cn } from "@/lib/utils";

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
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const activeOption =
    SORT_OPTIONS.find((option) => option.value === sort) ?? SORT_OPTIONS[0];

  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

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

      <div ref={dropdownRef} className="relative ms-auto">
        <button
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
          className={cn(
            "flex h-11 min-w-[180px] items-center justify-between gap-3 rounded-xl border bg-white ps-4 pe-3.5 text-[15px] transition-colors focus-visible:outline-2 focus-visible:outline-ribbon",
            open ? "border-ribbon" : "border-line hover:border-ribbon/50",
          )}
        >
          <span className="flex items-center gap-2">
            <span className="text-soft">الترتيب:</span>
            <span className="font-bold text-cocoa">{activeOption?.label}</span>
          </span>
          <ChevronDown
            className={cn(
              "size-4 text-ribbon transition-transform duration-200",
              open && "rotate-180",
            )}
            strokeWidth={2}
            aria-hidden="true"
          />
        </button>

        {open && (
          <ul
            role="listbox"
            aria-label="ترتيب الهدايا"
            className="absolute end-0 top-[calc(100%+6px)] z-30 w-48 overflow-hidden rounded-2xl border border-blush bg-white p-1.5 shadow-lg"
          >
            {SORT_OPTIONS.map((option) => {
              const isSelected = option.value === sort;
              return (
                <li key={option.value} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    onClick={() => {
                      onSortChange(option.value);
                      setOpen(false);
                    }}
                    className={cn(
                      "flex w-full items-center justify-between rounded-xl px-3 py-2 text-start text-sm transition-colors",
                      isSelected
                        ? "bg-mist font-bold text-ribbon"
                        : "text-cocoa hover:bg-mist/60",
                    )}
                  >
                    <span>{option.label}</span>
                    {isSelected && (
                      <Check
                        className="size-4 text-ribbon"
                        strokeWidth={2.2}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}