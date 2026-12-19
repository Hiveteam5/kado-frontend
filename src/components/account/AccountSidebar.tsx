import { Heart, LogOut, Truck, type LucideIcon } from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

const ACCOUNT_NAV: { to: string; label: string; icon: LucideIcon }[] = [
  { to: "/orders", label: "طلباتي", icon: Truck },
  { to: "/favorites", label: "المفضلة", icon: Heart },
];

export function AccountSidebar() {
  const { me, signOut } = useAuth();
  const name = me?.name?.trim() || "حسابي";

  return (
    <aside className="hidden gap-4 lg:grid">
      <div className="flex items-center gap-3 rounded-3xl border border-line bg-white p-4">
        <span
          aria-hidden="true"
          className="flex size-12 shrink-0 items-center justify-center rounded-full bg-ribbon font-bold text-blush"
        >
          {name.charAt(0)}
        </span>
        <div className="min-w-0">
          <p className="truncate font-bold text-cocoa">{name}</p>
          {me?.email && (
            <p dir="ltr" className="truncate text-start text-xs text-soft">
              {me.email}
            </p>
          )}
        </div>
      </div>

      <nav
        aria-label="حسابي"
        className="grid gap-1 rounded-3xl border border-line bg-white p-3"
      >
        {ACCOUNT_NAV.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-full px-4 py-2.5 text-cocoa transition-colors hover:bg-mist",
                isActive && "bg-blush/60 font-bold text-ribbon",
              )
            }
          >
            <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
            {label}
          </NavLink>
        ))}

        <hr className="my-1 border-line" />

        <button
          type="button"
          onClick={signOut}
          className="flex items-center gap-3 rounded-full px-4 py-2.5 text-start text-red-700 transition-colors hover:bg-red-50"
        >
          <LogOut className="size-5" strokeWidth={1.75} aria-hidden="true" />
          تسجيل الخروج
        </button>
      </nav>
    </aside>
  );
}