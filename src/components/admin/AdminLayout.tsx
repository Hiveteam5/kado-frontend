import { LogOut } from "lucide-react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";

import logo from "@/assets/logo.png";
import { AdminBanner } from "@/components/admin/AdminBanner";
import { ADMIN_NAV, type AdminNavItem } from "@/config/adminNav";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/utils";

const LIVE_ITEMS = ADMIN_NAV.flatMap((section) => section.items).filter(
  (item) => item.to,
);

const ITEM =
  "flex items-center gap-2.5 rounded-full px-3 py-2 text-[13px] font-bold transition-colors";
const ITEM_IDLE = "text-ribbon/80 hover:bg-blush/40";

function NavEntry({ item }: { item: AdminNavItem }) {
  const Icon = item.icon;

  /* لسا ما إلها صفحة: نفس الشكل العادي، والضغطة ما بتعمل شي */
  if (!item.to) {
    return (
   
      // <span className={cn(ITEM, ITEM_IDLE)}>
            <span className={cn(ITEM, "cursor-default text-ribbon/40")}>
        <Icon className="size-4 shrink-0" aria-hidden="true" />
        {item.label}
      </span>
    );
  }

  return (
    <NavLink
      to={item.to}
      className={({ isActive }) =>
        cn(ITEM, isActive ? "bg-blush/70 text-ribbon" : ITEM_IDLE)
      }
    >
      <Icon className="size-4 shrink-0" aria-hidden="true" />
      {item.label}
    </NavLink>
  );
}

export function AdminLayout() {
  const { me, signOut } = useAuth();
  const { pathname } = useLocation();

  const current = LIVE_ITEMS.find((item) => pathname.startsWith(item.to!));
  const displayName = me?.name?.trim() || me?.email || "المشرف";

  return (
    <div className="min-h-screen bg-cream text-cocoa lg:grid lg:grid-cols-[13rem_1fr]">
      {/* الموبايل والتابلت: شريط علوي بالصفحات الشغّالة */}
      <header className="border-b border-line/60 bg-header px-4 py-3 lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <Link to="/admin" aria-label="لوحة الإدارة">
            <img src={logo} alt="كادو" className="h-7 w-auto" />
          </Link>
          <button
            type="button"
            onClick={() => void signOut()}
            aria-label="تسجيل الخروج"
            className="flex size-10 items-center justify-center rounded-full border border-cream-deep text-ribbon hover:bg-blush"
          >
            <LogOut className="size-5" aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="الإدارة" className="mt-3 flex gap-2 overflow-x-auto">
          {LIVE_ITEMS.map((item) => (
            <NavEntry key={item.to} item={item} />
          ))}
        </nav>
      </header>

      {/* الديسكتوب: القائمة الجانبية */}
      <aside className="sticky top-0 hidden h-screen flex-col gap-4 overflow-y-auto border-s border-line/60 bg-white/70 px-3 py-4 lg:flex">
        <Link to="/admin" className="flex items-center gap-2 px-2">
          <img src={logo} alt="كادو" className="h-7 w-auto" />
          <span className="rounded-full bg-blush px-2 py-0.5 text-[11px] font-bold text-ribbon">
            إدارة
          </span>
        </Link>

        <nav aria-label="الإدارة" className="flex flex-1 flex-col gap-3">
          {ADMIN_NAV.map((section) => (
            <div key={section.title} className="grid gap-0.5">
              <p className="px-3 text-[11px] text-soft">{section.title}</p>
              {section.items.map((item) => (
                <NavEntry key={item.label} item={item} />
              ))}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 border-t border-line/60 px-1 pt-3">
          <span
            aria-hidden="true"
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-blush text-sm font-bold text-ribbon"
          >
            {displayName.charAt(0)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-bold text-cocoa">
              {displayName}
            </p>
            <p className="text-[11px] text-soft">المشرف</p>
          </div>
          <button
            type="button"
            onClick={() => void signOut()}
            aria-label="تسجيل الخروج"
            title="تسجيل الخروج"
            className="flex size-8 shrink-0 items-center justify-center rounded-full text-ribbon hover:bg-blush"
          >
            <LogOut className="size-4" aria-hidden="true" />
          </button>
        </div>
      </aside>

      <main className="min-w-0 px-4 py-6 lg:px-8">
        <AdminBanner
          title={current?.label ?? "لوحة الإدارة"}
          description={current?.description}
        />
        <div className="mt-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}