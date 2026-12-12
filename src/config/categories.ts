import { Cake, Calendar, Flower2, Gift, LayoutGrid, type LucideIcon } from "lucide-react";

export interface Category {
  id: string;
  label: string;
  icon: LucideIcon;
}

/** مؤقتة. لاحقاً بتيجي من الـAPI (GET /categories) والأيقونة بتنربط بالـid. */
export const CATEGORIES: Category[] = [
  { id: "all", label: "الكل", icon: LayoutGrid },
  { id: "flowers", label: "ورد", icon: Flower2 },
  { id: "sweets", label: "حلويات", icon: Cake },
  { id: "gifts", label: "هدايا", icon: Gift },
  { id: "occasions", label: "أعياد", icon: Calendar },
];