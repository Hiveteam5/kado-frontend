import { Link } from "react-router-dom";
import { ShoppingBag, User } from "lucide-react";

import logo from "@/assets/kado-logo.png";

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
  return (
    <header className="bg-blush">
      <div className="mx-auto flex h-[72px] max-w-[1360px] items-center gap-3 px-4 lg:h-[88px] lg:gap-7 lg:px-10">
        <Link
          to="/"
          aria-label="كادو - الصفحة الرئيسية"
          className="shrink-0 rounded-lg outline-none focus-visible:ring-[3px] focus-visible:ring-ribbon"
        >
          <img src={logo} alt="كادو" className="h-9 w-auto lg:h-11" />
        </Link>

        <nav aria-label="القائمة الرئيسية" className="hidden items-center gap-1 lg:flex">
          <NavLink to="/" end>
            الرئيسية
          </NavLink>
          <NavLink to="/favorites">المفضلة</NavLink>
          <NavLink to="/orders">طلباتي</NavLink>
        </nav>

        <SearchField
          onChange={(e) => onSearch?.(e.target.value)}
          className="mx-auto hidden max-w-[520px] min-w-[220px] flex-1 lg:flex"
        />
        <div className="flex-1 lg:hidden" />

        <div className="flex shrink-0 items-center gap-2 lg:gap-3">
          <button
            type="button"
            onClick={onCartClick}
            aria-label={`السلة، ${cartCount} عنصر`}
            className="relative flex size-11 items-center justify-center rounded-full bg-white text-ribbon outline-none focus-visible:ring-[3px] focus-visible:ring-ribbon sm:h-12 sm:w-auto sm:gap-2.5 sm:px-5 sm:text-base sm:font-semibold"
          >
            {cartCount > 0 && (
              <span className="absolute -start-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-ribbon px-1 text-[11px] font-bold text-white sm:static sm:h-6 sm:min-w-6 sm:text-[13px]">
                {cartCount}
              </span>
            )}
            <span className="hidden sm:inline">السلة</span>
            <ShoppingBag className="size-5" aria-hidden />
          </button>

          <button
            type="button"
            onClick={onLoginClick}
            aria-label="تسجيل الدخول"
            className="flex size-11 items-center justify-center rounded-full bg-ribbon text-white outline-none focus-visible:ring-[3px] focus-visible:ring-ribbon focus-visible:ring-offset-2 focus-visible:ring-offset-blush sm:h-12 sm:w-auto sm:gap-2 sm:px-6 sm:text-base sm:font-bold"
          >
            <User className="size-5" aria-hidden />
            <span className="hidden sm:inline">تسجيل الدخول</span>
          </button>
        </div>
      </div>

      <div className="px-4 pb-4 lg:hidden">
        <SearchField
          onChange={(e) => onSearch?.(e.target.value)}
          className="w-full"
        />
      </div>
    </header>
  );
}