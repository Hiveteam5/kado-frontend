import {
  NavLink as RouterNavLink,
  type NavLinkProps as RouterNavLinkProps,
} from "react-router-dom";

import { cn } from "@/lib/utils";

type NavLinkProps = Omit<RouterNavLinkProps, "className"> & {
  className?: string;
};

/** Header link. The page you are on gets a blush pill (aria-current is set by the router). */
export function NavLink({ className, ...props }: NavLinkProps) {
  return (
    <RouterNavLink
      className={({ isActive }) =>
        cn(
          // للخلفية الغامقة: حلقة تركيز وردي مع offset عنابي
          "flex h-10 shrink-0 items-center whitespace-nowrap rounded-full px-3.5 text-[15px] outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-blush focus-visible:ring-offset-2 focus-visible:ring-offset-ribbon xl:h-11 xl:px-4 xl:text-base",
          isActive
            ? // الصفحة الحالية: حبة وردي بنص عنابي
              "bg-blush px-4 font-bold text-ribbon xl:px-5"
            : // الباقي: نص وردي فاتح، وهوفر أبيض شفاف
              "font-medium text-blush hover:bg-white/10 hover:text-white",
          className,
        )
      }
      {...props}
    />
  );
}