import { NavLink } from "react-router-dom";
import { Heart, House, Package } from "lucide-react";

import { cn } from "@/lib/utils";

const items = [
  { to: "/", label: "الرئيسية", icon: House, end: true },
  { to: "/favorites", label: "المفضلة", icon: Heart, end: false },
  { to: "/orders", label: "طلباتي", icon: Package, end: false },
];

export function BottomNav() {
  return (
    <nav
      aria-label="التنقل السريع"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-blush bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="mx-auto flex max-w-md items-stretch justify-around">
        {items.map(({ to, label, icon: Icon, end }) => (
          <li key={to} className="flex-1">
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                cn(
                  "flex h-16 flex-col items-center justify-center gap-1 text-xs outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-ribbon",
                  isActive ? "font-bold text-ribbon" : "font-medium text-soft",
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={cn(
                      "flex h-8 w-14 items-center justify-center rounded-full transition-colors",
                      isActive && "bg-blush",
                    )}
                  >
                    <Icon className="size-5" aria-hidden />
                  </span>
                  {label}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}