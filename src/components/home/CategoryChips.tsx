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
      className="scrollbar-none -mx-4 flex gap-2.5 overflow-x-auto px-4 pb-1 md:mx-0 md:grid md:grid-cols-[repeat(auto-fit,minmax(120px,1fr))] md:gap-4 md:overflow-visible md:px-0"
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
              "flex shrink-0 items-center gap-2 rounded-full border-2 py-1.5 ps-1.5 pe-4 text-sm font-bold transition-colors",
              "md:flex-col md:justify-start md:gap-3 md:rounded-2xl md:px-3 md:py-4 md:text-[15px]",
              active
                ? "border-ribbon bg-ribbon text-white md:bg-linear-to-b md:from-soft md:to-ribbon md:shadow-md"
                : "border-blush/70 bg-white text-ribbon hover:border-ribbon",
            )}
          >
            <span
              className={cn(
                "flex size-8 shrink-0 items-center justify-center rounded-full md:size-12",
                active ? "bg-white/15 text-blush" : "bg-mist text-ribbon",
              )}
            >
              <Icon
                className="size-4 md:size-6"
                strokeWidth={2}
                aria-hidden="true"
              />
            </span>

            {/* صندوق بارتفاع سطرين، والاسم بيتوسّط داخله */}
            <span className="flex items-center whitespace-nowrap md:min-h-10 md:justify-center md:whitespace-normal">
              <span className="md:line-clamp-2 md:text-balance md:text-center md:leading-5">
                {label}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}