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
              "flex h-14 shrink-0 items-center gap-3 rounded-full border-2 ps-2 pe-5 text-[17px] font-bold transition-colors md:h-[68px] md:pe-6 md:text-lg",
              active
                ? "border-ribbon bg-ribbon text-white"
                : "border-blush bg-blush text-ribbon hover:border-ribbon",
            )}
          >
            <span
              className={cn(
                "flex size-10 items-center justify-center rounded-full md:size-[52px]",
                active ? "bg-soft text-blush" : "bg-white text-ribbon",
              )}
            >
              <Icon
                className="size-6 md:size-7"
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