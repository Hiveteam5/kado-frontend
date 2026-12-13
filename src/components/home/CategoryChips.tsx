import type { CategoryOption } from "@/config/categories";
import { cn } from "@/lib/utils";

interface CategoryChipsProps {
  categories: CategoryOption[];
  value: string;
  onChange: (id: string) => void;
}

export function CategoryChips({
  categories,
  value,
  onChange,
}: CategoryChipsProps) {
  return (
    <div
      role="group"
      aria-label="الأقسام"
      className="scrollbar-none -mx-4 flex gap-3 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
    >
      {categories.map(({ id, label, icon: Icon }) => {
        const active = id === value;

        return (
          <button
            key={id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(id)}
            className={cn(
              "flex h-12 shrink-0 items-center gap-2.5 rounded-full border-2 ps-1.5 pe-4 text-base font-bold transition-colors md:h-14 md:gap-3 md:pe-5 md:text-[17px]",
              active
                ? "border-ribbon bg-ribbon text-white"
                : "border-blush bg-blush text-ribbon hover:border-ribbon",
            )}
          >
            <span
              className={cn(
                "flex size-9 items-center justify-center rounded-full md:size-11",
                active ? "bg-soft text-blush" : "bg-white text-ribbon",
              )}
            >
              <Icon
                className="size-5 md:size-6"
                strokeWidth={2}
                aria-hidden="true"
              />
            </span>
            {label}
          </button>
        );
      })}
    </div>
  );
}