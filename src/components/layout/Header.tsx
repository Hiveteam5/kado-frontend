import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Gift,
  Heart,
  LogOut,
  type LucideIcon,
  Search,
  User,
  X,
} from "lucide-react";

/* ⚠ لازم نسخة اللوغو الغامقة (عنّابي) لأن الهيدر صار فاتح.
   صدّريها من فيجما بنفس الاسم وحطيها بـ assets */
import logo from "@/assets/logo.png";
import { NAV_ITEMS } from "@/config/navigation";
import { useAuth } from "@/hooks/useAuth";
import { useFavorites } from "@/hooks/useFavorites";
import { cn } from "@/lib/utils";

import { Container } from "./Container";

interface HeaderProps {
  cartCount?: number;
  onSearch?: (query: string) => void;
  onCartClick?: () => void;
  onLoginClick?: () => void;
}

/* زر أيقونة دائري فاتح (بدل HeaderButton الغامق) */
function IconButton({
  icon: Icon,
  label,
  badge,
  onClick,
  className,
}: {
  icon: LucideIcon;
  label: string;
  badge?: number;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={cn(
        "relative flex size-10 shrink-0 items-center justify-center rounded-full border border-cream-deep bg-cream-light text-ribbon transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ribbon xl:size-11",
        className,
      )}
    >
      <Icon className="size-5" aria-hidden="true" />
      {badge !== undefined && (
        <span
          aria-hidden="true"
          className="absolute -end-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-ribbon text-[11px] font-bold text-white ring-2 ring-cream-light"
        >
          {badge > 9 ? "9+" : badge}
        </span>
      )}
    </button>
  );
}

export function Header({
  cartCount = 0,
  onSearch,
  onCartClick,
  onLoginClick,
}: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const { session, me, isBlocked, signOut } = useAuth();
  const isLoggedIn = Boolean(session) && !isBlocked;
  const firstName = me?.name?.trim().split(/\s+/)[0];

  const { favorites } = useFavorites();
  const favoritesCount = favorites.length;

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  return (
    <header className="pointer-events-none sticky top-0 z-50 pb-3 pt-3">
      <Container>
        {/* px-4 بالموبايل: الكبسولة مدورة كتير، فالمحتوى بده مسافة من حوافها */}
                       <div className="pointer-events-auto flex h-16 items-center gap-2.5 rounded-full border border-cream-deep/70 bg-header px-4 shadow-[0_8px_30px_rgba(95,11,11,0.10)] backdrop-blur-md md:gap-4 md:px-5 lg:gap-5 xl:h-[72px] xl:gap-7">
          <Link
            to="/"
            aria-label="كادو - الصفحة الرئيسية"
            className={cn(
              "shrink-0 rounded-lg outline-none transition-opacity hover:opacity-90 focus-visible:ring-[3px] focus-visible:ring-blush",
              searchOpen && "max-md:hidden",
            )}
          >
            <img
              src={logo}
              alt="كادو"
              className="h-7 w-auto md:h-8 xl:h-9"
            />
          </Link>

          <nav
            aria-label="القائمة الرئيسية"
            className="hidden shrink-0 items-center gap-1 md:flex"
          >
            {NAV_ITEMS.filter((item) => !item.bottomOnly).map(
              ({ to, label, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    cn(
                      "whitespace-nowrap rounded-full px-3 py-2 text-sm font-bold transition-colors xl:px-4",
                      isActive
                        ? "bg-blush/60 text-ribbon"
                        : "text-ribbon/80 hover:bg-cream-deep/60 hover:text-ribbon",
                    )
                  }
                >
                  {label}
                </NavLink>
              ),
            )}
          </nav>

          {!searchOpen && <div className="flex-1 md:hidden" />}

          {/* البحث */}
          <div
            onKeyDown={(e) => {
              if (e.key === "Escape") setSearchOpen(false);
            }}
            className={cn(
              "relative min-w-0 flex-1 md:mx-auto md:block md:max-w-[380px] xl:max-w-[460px]",
              searchOpen ? "block" : "hidden",
            )}
          >
            <input
              ref={searchInputRef}
              type="search"
              enterKeyHint="search"
              placeholder="دوّر على هدية، ورد، حلويات..."
              aria-label="بحث"
              onChange={(e) => onSearch?.(e.target.value)}
              className="h-10 w-full rounded-full border border-cream-deep bg-cream-light pe-11 ps-5 text-sm text-ribbon outline-none transition placeholder:text-soft/60 focus:border-ribbon focus:bg-white xl:h-11"
            />
            <Search
              className="pointer-events-none absolute end-4 top-1/2 size-5 -translate-y-1/2 text-ribbon"
              aria-hidden="true"
            />
          </div>

          {searchOpen && (
            <IconButton
              icon={X}
              label="إغلاق البحث"
              onClick={() => setSearchOpen(false)}
              className="md:hidden"
            />
          )}

          {/* gap-3 بالموبايل: شارة السلة بتطلع 6px برا الزر، فبدها مسافة تكفيها عن اللي بجنبها */}
          <div
            className={cn(
              "flex shrink-0 items-center gap-3 md:gap-2 xl:gap-3",
              searchOpen && "max-md:hidden",
            )}
          >
            <IconButton
              icon={Search}
              label="بحث"
              onClick={() => setSearchOpen(true)}
              className="md:hidden"
            />

            <IconButton
              icon={Heart}
              label={
                favoritesCount > 0
                  ? `المفضلة، ${favoritesCount} عنصر`
                  : "المفضلة"
              }
              badge={favoritesCount > 0 ? favoritesCount : undefined}
              onClick={() => navigate("/favorites")}
              className="max-md:hidden"
            />

            <IconButton
              icon={Gift}
              label={cartCount > 0 ? `السلة، ${cartCount} عنصر` : "السلة"}
              badge={cartCount > 0 ? cartCount : undefined}
              onClick={onCartClick}
            />

            {isLoggedIn ? (
              <>
                {firstName && (
                  <Link
                    to="/orders"
                    className="hidden h-10 max-w-[160px] items-center gap-2 rounded-full border border-cream-deep bg-cream-light pe-4 ps-1.5 text-sm font-bold text-ribbon transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ribbon lg:inline-flex xl:h-11"
                  >
                    <span
                      aria-hidden="true"
                      className="flex size-8 shrink-0 items-center justify-center rounded-full bg-blush text-sm font-bold text-ribbon"
                    >
                      {firstName.charAt(0)}
                    </span>
                    <span className="truncate">{firstName}</span>
                  </Link>
                )}
                <button
                  type="button"
                  onClick={signOut}
                  aria-label={
                    firstName
                      ? `تسجيل الخروج، ${firstName}`
                      : "تسجيل الخروج"
                  }
                  title={
                    firstName
                      ? `تسجيل الخروج، ${firstName}`
                      : "تسجيل الخروج"
                  }
                  className="flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-2 text-sm font-bold text-ribbon/80 transition-colors hover:bg-cream-deep/60 hover:text-ribbon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ribbon xl:h-11 xl:px-3"
                >
                  <LogOut className="size-5" aria-hidden="true" />
                  <span className="hidden xl:inline">خروج</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={onLoginClick}
                aria-label="تسجيل الدخول"
                className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-ribbon px-3.5 text-sm font-bold text-white transition-colors hover:bg-cocoa focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ribbon sm:px-4 xl:h-11 xl:px-5"
              >
                <User className="size-4" aria-hidden="true" />
                {/* "دخول" بالموبايل لتوفير مساحة، و"تسجيل الدخول" من sm وطالع */}
                <span className="sm:hidden" aria-hidden="true">
                  دخول
                </span>
                <span className="hidden sm:inline">تسجيل الدخول</span>
              </button>
            )}
          </div>
        </div>
      </Container>
    </header>
  );
}