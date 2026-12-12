import type { ButtonHTMLAttributes } from "react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface HeaderButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: LucideIcon;
  /** الاسم للقارئ الشاشة (إلزامي لأن الزر أيقونة فقط على الشاشات الصغيرة) */
  label: string;
  variant?: "light" | "dark";
  /** نص يظهر بجانب الأيقونة من عرض 1024px وفوق */
  text?: string;
  /** عدّاد صغير (مثلاً عدد عناصر السلة)، يخفى إذا 0 */
  badge?: number;
}

export function HeaderButton({
  icon: Icon,
  label,
  variant = "light",
  text,
  badge = 0,
  className,
  ...props
}: HeaderButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      className={cn(
        "relative flex size-11 items-center justify-center rounded-full outline-none focus-visible:ring-[3px] focus-visible:ring-ribbon md:size-12",
        variant === "light"
          ? "bg-white text-ribbon"
          : "bg-ribbon text-white focus-visible:ring-offset-2 focus-visible:ring-offset-blush",
        text && "lg:w-auto lg:gap-2.5 lg:px-5 lg:text-base lg:font-semibold",
        className,
      )}
      {...props}
    >
      <Icon className="size-5" aria-hidden />
      {text && <span className="hidden lg:inline">{text}</span>}
      {badge > 0 && (
        <span
          className={cn(
            "absolute -start-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[11px] font-bold",
            variant === "light" ? "bg-ribbon text-white" : "bg-white text-ribbon",
            text && "lg:static lg:h-6 lg:min-w-6 lg:text-[13px]",
          )}
        >
          {badge}
        </span>
      )}
    </button>
  );
}