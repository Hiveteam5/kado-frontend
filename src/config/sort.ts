export type SortKey = "newest" | "price_asc" | "price_desc" | "popular";

export const DEFAULT_SORT: SortKey = "newest";

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "newest", label: "الأحدث" },
  { value: "price_asc", label: "الأرخص" },
  { value: "price_desc", label: "الأغلى" },
  { value: "popular", label: "الأكثر طلباً" },
];