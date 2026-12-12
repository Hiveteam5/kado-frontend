import {
  Blocks,
  Cake,
  Flower2,
  Gift,
  LayoutGrid,
  Shirt,
  Smartphone,
  SprayCan,
  type LucideIcon,
} from "lucide-react";
import type { Category } from "@/types/category";

/** الخيار اللي بتعرضه شرائح الأقسام */
export interface CategoryOption {
  id: string;
  label: string;
  icon: LucideIcon;
}

export const ALL_CATEGORY_ID = "all";

/* "الكل" = كل المنتجات بدون قسم، من عندنا مش من السيرفر */
export const ALL_OPTION: CategoryOption = {
  id: ALL_CATEGORY_ID,
  label: "الكل",
  icon: LayoutGrid,
};

/* أسماء الأيقونات اللي بيرجعها السيرفر. أي اسم جديد بيطلع Gift لحد ما نضيفه */
const ICONS: Record<string, LucideIcon> = {
  flower: Flower2,
  cake: Cake,
  shirt: Shirt,
  perfume: SprayCan,
  toy: Blocks,
  device: Smartphone,
};

export function toCategoryOption(category: Category): CategoryOption {
  return {
    id: String(category.id),
    label: category.name,
    icon: ICONS[category.icon] ?? Gift,
  };
}