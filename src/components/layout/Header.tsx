import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Search, ShoppingBag, User, X } from "lucide-react";

import logo from "@/assets/kado-logo.png";
import { NAV_ITEMS } from "@/config/navigation";
import { cn } from "@/lib/utils";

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

  useEffect(() => {
    if (searchOpen) searchRef.current?.querySelector("input")?.focus();
  }, [searchOpen]);

  return (
    <header className="bg-blush">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center gap-3 px-4 md:h-[88px] md:gap-5 md:px-6 lg:gap-7 lg:px-10">
        <Link
          to="/"
          aria-label="كادو - الصفحة الرئيسية"
          className={cn(
            "shrink-0 rounded-lg outline-none focus-visible:ring-[3px] focus-visible:ring-ribbon",
            searchOpen && "max-md:hidden",
          )}
        >
          <img src={logo} alt="كادو" className="h-11 w-auto" />
        </Link>

        <nav aria-label="القائمة الرئيسية" className="hidden items-center gap-1 md:flex">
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
            "min-w-0 flex-1 md:mx-auto md:block md:max-w-[520px]",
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
            "flex shrink-0 items-center gap-2 lg:gap-3",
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
          <HeaderButton
            icon={User}
            variant="dark"
            label="تسجيل الدخول"
            text="تسجيل الدخول"
            onClick={onLoginClick}
          />
        </div>
      </div>
    </header>
  );
}