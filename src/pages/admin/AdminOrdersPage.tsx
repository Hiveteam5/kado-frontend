import { Search } from "lucide-react";
import { useRef, useState } from "react";
import { AdminCard } from "@/components/admin/AdminCard";
import { AdminOrdersTable } from "@/components/admin/AdminOrdersTable";
import { OrderDetailPanel } from "@/components/admin/OrderDetailPanel";
import { useAdminCheckouts } from "@/hooks/useAdminOrders";
import { RANGE_OPTIONS, type DateRange } from "@/lib/adminOrders";
import { cn } from "@/lib/utils";
import type { AdminCheckoutFilters } from "@/types/admin";

/* قيم status من الـ API */
const TABS: { value: string; label: string }[] = [
  { value: "", label: "الكل" },
  { value: "payment_review", label: "بانتظار المراجعة" },
  { value: "new", label: "جديد" },
  { value: "accepted", label: "مقبول" },
  { value: "preparing", label: "قيد التجهيز" },
  { value: "out_for_delivery", label: "بالطريق" },
  { value: "delivered", label: "تم التسليم" },
  { value: "cancelled", label: "ملغي" },
];

const EMPTY_FILTERS: AdminCheckoutFilters = {
  status: "",
  range: "",
  search: "",
};

export function AdminOrdersPage() {
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [page, setPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const [selectedCode, setSelectedCode] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const query = useAdminCheckouts(filters, page);
  const items = query.data?.items ?? [];
  const selected =
    items.find((o) => o.tracking_code === selectedCode) ?? items[0];
  const totalPages = query.data
    ? Math.max(1, Math.ceil(query.data.total / query.data.limit))
    : 1;

  const update = (patch: Partial<AdminCheckoutFilters>) => {
    setFilters((current) => ({ ...current, ...patch }));
    setPage(1);
  };

  const handleSelect = (code: string) => {
    setSelectedCode(code);
    /* بالشاشات الضيقة اللوحة تحت الجدول، فبننزل عليها */
    if (window.matchMedia("(max-width: 1099px)").matches) {
      requestAnimationFrame(() =>
        panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
      );
    }
  };

  return (
    <div className="grid gap-5">
      <div
        role="tablist"
        aria-label="حالة الطلب"
                className="flex gap-6 overflow-x-auto border-b border-line [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {TABS.map(({ value, label }) => {
          const active = filters.status === value;
          return (
            <button
              key={value || "all"}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => update({ status: value })}
              className={cn(
                "-mb-px shrink-0 whitespace-nowrap border-b-2 pb-3 text-sm transition-colors",
                active
                  ? "border-ribbon font-bold text-ribbon"
                  : "border-transparent text-cocoa hover:text-ribbon",
              )}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div className="grid items-start gap-5 min-[1100px]:grid-cols-[1fr_20rem]">
        <AdminCard>
          <div className="flex flex-wrap items-center gap-3">
            <form
              role="search"
              className="relative min-w-48 flex-1"
              onSubmit={(e) => {
                e.preventDefault();
                update({ search: searchText });
              }}
            >
              <input
                type="search"
                value={searchText}
                maxLength={20}
                onChange={(e) => {
                  setSearchText(e.target.value);
                  if (e.target.value === "") update({ search: "" });
                }}
                placeholder="دوّر برقم الطلب"
                aria-label="بحث برقم الطلب"
                className="h-10 w-full rounded-full border border-line bg-white  pe-11 ps-4 text-sm text-cocoa placeholder:text-soft/60 focus-visible:outline-2 focus-visible:outline-ribbon"
              />
              <button
                type="submit"
                aria-label="بحث"
                className="absolute end-1.5 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-ribbon hover:bg-blush"
              >
                <Search className="size-4" aria-hidden="true" />
              </button>
            </form>

            <select
              value={filters.range}
              onChange={(e) => update({ range: e.target.value as DateRange })}
              aria-label="الفترة"
              className="h-10 rounded-full border border-line bg-white px-4 text-sm text-cocoa focus-visible:outline-2 focus-visible:outline-ribbon"
            >
              {RANGE_OPTIONS.map(({ value, label }) => (
                <option key={value || "all"} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          {query.isPending ? (
            <p className="py-12 text-center text-soft">عم نحمّل الطلبات…</p>
          ) : query.isError ? (
            <p role="alert" className="py-12 text-center text-red-700">
              {query.error instanceof Error
                ? query.error.message
                : "ما قدرنا نجيب الطلبات"}
            </p>
          ) : items.length === 0 ? (
            <p className="py-12 text-center text-soft">
              ما في طلبات بهالفلاتر.
            </p>
          ) : (
            <AdminOrdersTable
              items={items}
              selectedCode={selected?.tracking_code}
              onSelect={handleSelect}
              dimmed={query.isPlaceholderData}
            />
          )}

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-4">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="h-9 rounded-full border border-line bg-white px-5 text-sm font-bold text-ribbon hover:bg-blush disabled:opacity-40"
              >
                السابق
              </button>
              <span className="text-sm text-soft">
                صفحة {page} من {totalPages}
              </span>
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="h-9 rounded-full border border-line bg-white px-5 text-sm font-bold text-ribbon hover:bg-blush disabled:opacity-40"
              >
                التالي
              </button>
            </div>
          )}
        </AdminCard>

        <div ref={panelRef} className="scroll-mt-4">
          {selected ? (
            <OrderDetailPanel key={selected.tracking_code} code={selected.tracking_code} />
          ) : (
            <AdminCard>
              <p className="py-8 text-center text-soft">
                اختاري طلب لتشوفي تفاصيله.
              </p>
            </AdminCard>
          )}
        </div>
      </div>
    </div>
  );
}