import type { ComponentProps } from "react";
import { Search } from "lucide-react";

import { cn } from "@/lib/utils";

interface SearchFieldProps extends ComponentProps<"input"> {
  variant?: "light" | "dark";
}

export function SearchField({
  className,
  variant = "light",
  ...props
}: SearchFieldProps) {
  const dark = variant === "dark";

  return (
    <label
      className={cn(
        "group flex h-11 cursor-text items-center gap-2.5 rounded-full px-4 transition-all duration-200 focus-within:ring-[3px] xl:h-12 xl:gap-3 xl:px-5",
        dark
          ? "border border-white/30 bg-white/15 text-blush hover:border-white/40 hover:bg-white/20 focus-within:border-transparent focus-within:bg-white focus-within:text-ribbon focus-within:ring-blush/60"
          : "bg-white text-soft shadow-sm focus-within:text-ribbon focus-within:ring-ribbon/30",
        className,
      )}
    >
      <Search className="size-5 shrink-0 transition-colors" aria-hidden />
      <input
        type="search"
        aria-label="ابحث عن هدية"
        placeholder="دوّر على هدية…"
        className={cn(
          "min-w-0 flex-1 bg-transparent text-[15px] outline-none transition-colors xl:text-base",
          // إخفاء زر المسح الافتراضي للمتصفح ليبقى الشكل نظيفاً
          "[&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden",
          dark
            ? "text-white placeholder:text-white/75 group-focus-within:text-cocoa group-focus-within:placeholder:text-soft/75"
            : "text-cocoa placeholder:text-soft/75",
        )}
        {...props}
      />
    </label>
  );
}