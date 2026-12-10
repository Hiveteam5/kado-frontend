import {
  NavLink as RouterNavLink,
  type NavLinkProps as RouterNavLinkProps,
} from "react-router-dom";

import { cn } from "@/lib/utils";

type NavLinkProps = Omit<RouterNavLinkProps, "className"> & {
  className?: string;
};

/** Header link. The page you are on gets a white pill (aria-current is set by the router). */
export function NavLink({ className, ...props }: NavLinkProps) {
  return (
    <RouterNavLink
      className={({ isActive }) =>
        cn(
          "flex h-11 items-center rounded-full px-4 text-base text-ribbon outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ribbon",
          isActive ? "bg-white px-5 font-bold" : "font-medium hover:bg-white/50",
          className,
        )
      }
      {...props}
    />
  );
}