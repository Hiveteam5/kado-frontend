import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { LogOut, Search, ShoppingBag, User, X } from "lucide-react";

import logo from "@/assets/kado-logo.png";
import { NAV_ITEMS } from "@/config/navigation";
import { useAuth } from "@/hooks/useAuth";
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
  // البحث المفتوح موجود فقط على الموبايل (تحت 768px)
  const [searchOpen, setSearchOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const { session, me, isBlocked, signOut } = useAuth();
  const isLoggedIn = Boolean(session) && !isBlocked;
  // أول كلمة من الاسم (الاسم الكامل بياخد مكان كتير بالهيدر)
  const firstName = me?.name?.trim().split(/\s+/)[0];

  useEffect(() => {
    if (searchOpen) searchRef.current?.querySelector("input")?.focus();
  }, [searchOpen]);

  return (
    <header className="bg-blush">
      {/* ← ارتفاع: 64px موبايل وتابلت ولابتوب، و72px على xl بس (كان 88px) */}
      <Container className="flex h-16 items-center gap-3 md:gap-4 lg:gap-5 xl:h-[72px] xl:gap-7">
        <Link
          to="/"
          aria-label="كادو - الصفحة الرئيسية"
          className={cn(
            "shrink-0 rounded-lg outline-none focus-visible:ring-[3px] focus-visible:ring-ribbon",
            searchOpen && "max-md:hidden",
          )}
        >
          {/* ← لوجو أصغر: 32px موبايل، 36px تابلت ولابتوب، 40px xl (كان 44px) */}
          <img src={logo} alt="كادو" className="h-8 w-auto md:h-9 xl:h-10" />
        </Link>

        <nav
          aria-label="القائمة الرئيسية"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ITEMS.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end}>
              {label}
            </NavLink>
          ))}
        </nav>

        {!searchOpen && <div className="flex-1 md:hidden" />}

        <div
          ref={searchRef}
          onKeyDown={(e) => e.key === "Escape" && setSearchOpen(false)}
          className={cn(
            /* ← بحث أضيق: 360 لابتوب، 440 xl (كان 520) */
            "min-w-0 flex-1 md:mx-auto md:block md:max-w-[360px] xl:max-w-[440px]",
            searchOpen ? "block" : "hidden",
          )}
        >
          <SearchField
            onChange={(e) => onSearch?.(e.target.value)}
            className="w-full"
          />
        </div>

        {searchOpen && (
          <HeaderButton
            icon={X}
            label="إغلاق البحث"
            onClick={() => setSearchOpen(false)}
            className="md:hidden"
          />
        )}

        <div
          className={cn(
            /* ← مسافة أصغر بين الأزرار على الشاشات الأصغر */
            "flex shrink-0 items-center gap-2 xl:gap-3",
            searchOpen && "max-md:hidden",
          )}
        >
          <HeaderButton
            icon={Search}
            label="بحث"
            onClick={() => setSearchOpen(true)}
            className="md:hidden"
          />
          <HeaderButton
            icon={ShoppingBag}
            label={`السلة، ${cartCount} عنصر`}
            text="السلة"
            badge={cartCount}
            onClick={onCartClick}
          />

          {isLoggedIn ? (
            <>
              {firstName && (
                <span className="hidden h-10 max-w-[160px] items-center gap-2 rounded-full bg-white/60 pe-4 ps-1 text-sm font-medium text-cocoa lg:inline-flex">
                  <span
                    aria-hidden="true"
                    className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-ribbon"
                  >
                    <User className="size-4" />
                  </span>
                  <span className="truncate">{firstName}</span>
                </span>
              )}
              <HeaderButton
                icon={LogOut}
                variant="dark"
                label={firstName ? `تسجيل الخروج، ${firstName}` : "تسجيل الخروج"}
                text="خروج"
                onClick={signOut}
              />
            </>
          ) : (
            <HeaderButton
              icon={User}
              variant="dark"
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