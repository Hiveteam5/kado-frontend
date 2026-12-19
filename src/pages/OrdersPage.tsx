import { useState } from "react";
import { Link } from "react-router-dom";
import { ORDER_GRID, OrderRow } from "@/components/order/OrderRow";
import { useMyOrders } from "@/hooks/useMyOrders";
import { summarizeOrder, type OrderTab } from "@/lib/orders";
import { cn } from "@/lib/utils";

const TABS: { id: OrderTab; label: string }[] = [
  { id: "current", label: "الحالية" },
  { id: "past", label: "السابقة" },
  { id: "cancelled", label: "ملغية" },
];

const EMPTY_TEXT: Record<OrderTab, string> = {
  current: "ما في طلبات حالية.",
  past: "ما في طلبات سابقة.",
  cancelled: "ما في طلبات ملغية.",
};

export function OrdersPage() {
  const [tab, setTab] = useState<OrderTab>("current");
  const query = useMyOrders();

  const orders = query.data?.pages.flatMap((page) => page.items) ?? [];
  const byTab = (id: OrderTab) =>
    orders.filter((o) => summarizeOrder(o.status, o.orders).tab === id);
  const visible = byTab(tab);

  return (
    <div className="grid gap-6">
      <header>
        <h1 className="font-display text-3xl text-ribbon md:text-4xl">طلباتي</h1>
        <p className="text-soft">تابع طلباتك الحالية وارجع للسابقة.</p>
      </header>

      <div role="tablist" className="flex gap-6 border-b border-line">
        {TABS.map(({ id, label }) => {
          const count = byTab(id).length;
          const selected = id === tab;

          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setTab(id)}
              className={cn(
                "-mb-px border-b-2 pb-3 text-cocoa transition-colors",
                selected
                  ? "border-ribbon font-bold text-ribbon"
                  : "border-transparent hover:text-ribbon",
              )}
            >
              {label}
              {count > 0 && ` (${count})`}
            </button>
          );
        })}
      </div>

      {query.isPending ? (
        <p className="py-12 text-center text-soft">عم نحمّل طلباتك…</p>
      ) : query.isError ? (
        <p role="alert" className="py-12 text-center text-red-700">
          {query.error instanceof Error
            ? query.error.message
            : "ما قدرنا نجيب طلباتك"}
        </p>
      ) : visible.length === 0 ? (
        <div className="grid justify-items-center gap-3 rounded-3xl border border-line bg-white p-10 text-center">
          <p className="text-soft">{EMPTY_TEXT[tab]}</p>
          {tab === "current" && (
            <Link
              to="/"
              className="inline-flex h-12 items-center rounded-full bg-ribbon px-8 font-bold text-white hover:bg-ribbon-deep"
            >
              تصفّح الهدايا
            </Link>
          )}
        </div>
      ) : (
        <div className="overflow-hidden rounded-3xl border border-line bg-white">
          <div
            className={`hidden bg-mist px-5 py-3 text-sm text-soft md:grid md:gap-4 ${ORDER_GRID}`}
          >
            <span>الطلب</span>
            <span>تاريخ الطلب</span>
            <span>المبلغ</span>
            <span>الحالة</span>
          </div>
          <ul className="divide-y divide-line">
            {visible.map((order) => (
              <OrderRow key={order.tracking_code} order={order} />
            ))}
          </ul>
        </div>
      )}

      {query.hasNextPage && (
        <button
          type="button"
          onClick={() => void query.fetchNextPage()}
          disabled={query.isFetchingNextPage}
          className="h-12 justify-self-center rounded-full border-2 border-ribbon px-8 font-bold text-ribbon hover:bg-blush disabled:opacity-60"
        >
          {query.isFetchingNextPage ? "عم نحمّل…" : "عرض المزيد"}
        </button>
      )}
    </div>
  );
}