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
        // ← size-11 (44px) على كل الأحجام حتى lg، و48px على xl بس (كان md:size-12)
        "relative flex size-11 items-center justify-center rounded-full outline-none focus-visible:ring-[3px] focus-visible:ring-ribbon xl:size-12",
        variant === "light"
          ? "bg-white text-ribbon"
          : "bg-ribbon text-white focus-visible:ring-offset-2 focus-visible:ring-offset-blush",
        // ← زر بنص: ارتفاع 40px وخط 15px على lg، ويرجع 44px و16px على xl
        text &&
          "lg:h-10 lg:w-auto lg:gap-2 lg:px-4 lg:text-[15px] lg:font-semibold xl:h-11 xl:gap-2.5 xl:px-5 xl:text-base",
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
            // ← العدّاد جوّا الزر على lg: أصغر شوي
            text && "lg:static lg:h-5 lg:min-w-5 lg:text-xs xl:h-6 xl:min-w-6 xl:text-[13px]",
          )}
        >
          {badge}
        </span>
      )}
    </button>
  );
}