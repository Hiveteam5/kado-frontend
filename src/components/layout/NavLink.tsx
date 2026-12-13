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
          // ← h-10 و15px على lg، وبترجع h-11 و16px على xl (كان h-11 و16px دايماً)
          "flex h-10 items-center rounded-full px-3.5 text-[15px] text-ribbon outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ribbon xl:h-11 xl:px-4 xl:text-base",
          isActive
            ? "bg-white px-4 font-bold xl:px-5"
            : "font-medium hover:bg-white/50",
          className,
        )
      }
      {...props}
    />
  );
}