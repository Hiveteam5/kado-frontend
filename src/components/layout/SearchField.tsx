import type { ComponentProps } from "react";
import { Search } from "lucide-react";

import { cn } from "@/lib/utils";

export function SearchField({ className, ...props }: ComponentProps<"input">) {
  return (
    <label
      className={cn(
        // ← h-11 (44px) بدل 52px، وh-12 على xl
        "flex h-11 items-center gap-2.5 rounded-full bg-white px-4 text-soft focus-within:ring-[3px] focus-within:ring-ribbon xl:h-12 xl:gap-3 xl:px-5",
        className,
      )}
    >
      <Search className="size-5 shrink-0" aria-hidden />
      <input
        type="search"
        aria-label="ابحث عن هدية"
        placeholder="دوّر على هدية…"
        className="min-w-0 flex-1 bg-transparent text-[15px] text-cocoa outline-none placeholder:text-soft/75 xl:text-base"
        {...props}
      />
    </label>
  );
}