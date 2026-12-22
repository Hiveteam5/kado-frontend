import {
  Bell,
  FileText,
  LayoutDashboard,
  LayoutGrid,
  type LucideIcon,
  MessageCircle,
  RotateCcw,
  Settings,
  Star,
  Store,
  Tag,
  Truck,
  UserPlus,
  Users,
  Wallet,
} from "lucide-react";

export interface AdminNavItem {
  label: string;
  icon: LucideIcon;
  /** بدون to = لسا ما إلها صفحة (بتظهر "قريباً") */
  to?: string;
  /** السطر تحت عنوان البانر */
  description?: string;
}

export interface AdminNavSection {
  title: string;
  items: AdminNavItem[];
}

/** القائمة الجانبية: مرتبة زي الفيغما */
export const ADMIN_NAV: AdminNavSection[] = [
  {
    title: "التشغيل",
    items: [
      { label: "لوحة التحكم", icon: LayoutDashboard },
      { label: "طلبات التسجيل", icon: UserPlus },
      { label: "المتاجر", icon: Store },
      { label: "التصنيفات", icon: LayoutGrid },
      {
        label: "الطلبات",
        icon: Truck,
        to: "/admin/orders",
        description: "كل الطلبات من كل المتاجر",
      },
    ],
  },
  {
    title: "المال",
    items: [
      {
        label: "إثباتات الدفع",
        icon: Wallet,
        to: "/admin/payments",
        description: "الأقدم أول · بانتظار المراجعة",
      },
      { label: "الإرجاع والاسترداد", icon: RotateCcw },
    ],
  },
  {
    title: "الناس",
    items: [
      { label: "الزبائن", icon: Users },
      { label: "التقارير والتسويات", icon: FileText },
      { label: "العروض والكوبونات", icon: Tag },
    ],
  },
  {
    title: "المحتوى",
    items: [
      { label: "التقييمات", icon: Star },
      { label: "الدعم", icon: MessageCircle },
    ],
  },
  {
    title: "النظام",
    items: [
      { label: "الإشعارات", icon: Bell },
      { label: "إعدادات النظام", icon: Settings },
    ],
  },
];