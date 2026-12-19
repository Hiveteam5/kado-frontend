import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Gift, Heart, LogOut, Search, User, X } from "lucide-react";

import logo from "@/assets/kado-logo-light.png";
import { NAV_ITEMS } from "@/config/navigation";
import { useAuth } from "@/hooks/useAuth";
import { useFavorites } from "@/hooks/useFavorites";
import { cn } from "@/lib/utils";

import { Container } from "./Container";
import { HeaderButton } from "./HeaderButton";
import { NavLink } from "./NavLink";
import { SearchField } from "./SearchField";

interface HeaderProps {
  cartCount?: number;
  onSearch?: (query: string) => void;
  onCartClick?: () => void;
  onLoginClick?: () => void;
}

export function Header({
  cartCount = 0,
  onSearch,
  onCartClick,
  onLoginClick,
}: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const { session, me, isBlocked, signOut } = useAuth();
  const isLoggedIn = Boolean(session) && !isBlocked;
  const firstName = me?.name?.trim().split(/\s+/)[0];

  /* العدّاد من قائمة المفضلة نفسها (بتكون فاضية لو مش مسجّلة) */
  const { favorites } = useFavorites();
  const favoritesCount = favorites.length;

  useEffect(() => {
    if (searchOpen) searchRef.current?.querySelector("input")?.focus();
  }, [searchOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ribbon/95 backdrop-blur-md">
      <Container className="flex h-16 items-center gap-3 md:gap-4 lg:gap-5 xl:h-[72px] xl:gap-7">
        <Link
          to="/"
          aria-label="كادو - الصفحة الرئيسية"
          className={cn(
            "shrink-0 rounded-lg outline-none transition-opacity hover:opacity-90 focus-visible:ring-[3px] focus-visible:ring-blush",
            searchOpen && "max-md:hidden",
          )}
        >
          <img src={logo} alt="كادو" className="h-8 w-auto md:h-9 xl:h-10" />
        </Link>

        <nav
          aria-label="القائمة الرئيسية"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ITEMS.filter((item) => !item.bottomOnly).map(
            ({ to, label, end }) => (
              <NavLink key={to} to={to} end={end}>
                {label}
              </NavLink>
            ),
          )}
        </nav>

        {!searchOpen && <div className="flex-1 md:hidden" />}

        <div
          ref={searchRef}
          onKeyDown={(e) => e.key === "Escape" && setSearchOpen(false)}
          className={cn(
            "min-w-0 flex-1 md:mx-auto md:block md:max-w-[380px] xl:max-w-[460px]",
            searchOpen ? "block" : "hidden",
          )}
        >
          <SearchField
            variant="dark"
            onChange={(e) => onSearch?.(e.target.value)}
            className="w-full"
          />
        </div>

        {searchOpen && (
          <HeaderButton
            icon={X}
            variant="outline"
            label="إغلاق البحث"
            onClick={() => setSearchOpen(false)}
            className="md:hidden"
          />
        )}

        <div
          className={cn(
            "flex shrink-0 items-center gap-2 xl:gap-3",
            searchOpen && "max-md:hidden",
          )}
        >
          <HeaderButton
            icon={Search}
            variant="outline"
            label="بحث"
            onClick={() => setSearchOpen(true)}
            className="md:hidden"
          />

          <HeaderButton
            icon={Heart}
            variant="outline"
            label={
              favoritesCount > 0
                ? `المفضلة، ${favoritesCount} عنصر`
                : "المفضلة"
            }
            badge={favoritesCount > 0 ? favoritesCount : undefined}
            onClick={() => navigate("/favorites")}
            className="max-md:hidden"
          />

          <HeaderButton
            icon={Gift}
            variant="outline"
            label={cartCount > 0 ? `السلة، ${cartCount} عنصر` : "السلة"}
            badge={cartCount > 0 ? cartCount : undefined}
            onClick={onCartClick}
          />

          {isLoggedIn ? (
            <>
              {firstName && (
                <Link
                  to="/orders"
                  className="hidden h-10 max-w-[160px] items-center gap-2 rounded-full border border-white/25 bg-white/10 pe-4 ps-1.5 text-sm font-medium text-white transition hover:bg-white/15 lg:inline-flex xl:h-11"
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
              <HeaderButton
                icon={LogOut}
                variant="ghost"
                label={
                  firstName ? `تسجيل الخروج، ${firstName}` : "تسجيل الخروج"
                }
                text="خروج"
                onClick={signOut}
              />
            </>
          ) : (
            <HeaderButton
              icon={User}
              variant="blush"
              label="تسجيل الدخول"
              text="تسجيل الدخول"
              onClick={onLoginClick}
            />
          )}
        </div>
      </Container>
    </header>
  );
}