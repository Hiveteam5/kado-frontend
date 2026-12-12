import { Heart, House, Package, type LucideIcon } from "lucide-react";

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  /** true = الرابط يتفعّل فقط عند المطابقة التامة (للصفحة الرئيسية) */
  end?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { to: "/", label: "الرئيسية", icon: House, end: true },
  { to: "/favorites", label: "المفضلة", icon: Heart },
  { to: "/orders", label: "طلباتي", icon: Package },
];