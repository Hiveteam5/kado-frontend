import type { ComponentProps } from "react";
import { Search } from "lucide-react";

import { cn } from "@/lib/utils";

export function SearchField({ className, ...props }: ComponentProps<"input">) {
  return (
    <label
      className={cn(
        "flex h-[52px] items-center gap-3 rounded-full bg-white px-5 text-soft focus-within:ring-[3px] focus-within:ring-ribbon",
        className,
      )}
    >
      <Search className="size-[22px] shrink-0" aria-hidden />
      <input
        type="search"
        aria-label="ابحث عن هدية"
        placeholder="دوّر على هدية…"
        className="min-w-0 flex-1 bg-transparent text-[17px] text-cocoa outline-none placeholder:text-soft/75"
        {...props}
      />
    </label>
  );
}