import { FileText } from "lucide-react";
import { OrderStatusBadge } from "@/components/order/OrderStatusBadge";
import {
  CHECKOUT_LABEL,
  CHECKOUT_TONE,
  formatDelivery,
  ils,
  PART_LABEL,
  PART_TONE,
} from "@/lib/adminOrders";
import { shopsLabel } from "@/lib/orders";
import { timeAgo } from "@/lib/time";
import { cn } from "@/lib/utils";
import type { AdminCheckoutListItem } from "@/types/admin";

/* الطلب | المتجر | المستلم | الموعد | المبلغ | الحالة */
const COLS =
  "md:grid-cols-[1.3fr_1fr_1.1fr_1.1fr_0.9fr_1.1fr]";

/** بعد الدفع بنعرض حالة المتجر، وقبله حالة الدفع */
function rowStatus(order: AdminCheckoutListItem) {
  if (order.status === "paid" && order.orders.length > 0) {
    const part = order.orders[0].status;
    return { label: PART_LABEL[part], tone: PART_TONE[part] };
  }
  return {
    label: CHECKOUT_LABEL[order.status],
    tone: CHECKOUT_TONE[order.status],
  };
}

interface AdminOrdersTableProps {
  items: AdminCheckoutListItem[];
  selectedCode: string | undefined;
  onSelect: (code: string) => void;
  dimmed?: boolean;
}

export function AdminOrdersTable({
  items,
  selectedCode,
  onSelect,
  dimmed = false,
}: AdminOrdersTableProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-line/60 transition-opacity",
        dimmed && "opacity-60",
      )}
    >
      <div
        className={cn(
          "hidden bg-mist px-4 py-3 text-xs text-soft md:grid md:gap-3",
          COLS,
        )}
      >
        <span>الطلب</span>
        <span>المتجر</span>
        <span>المستلم</span>
        <span>الموعد</span>
        <span>المبلغ</span>
        <span>الحالة</span>
      </div>

      <ul className="divide-y divide-line/60">
        {items.map((order) => {
          const selected = order.tracking_code === selectedCode;
          const status = rowStatus(order);

          return (
            <li key={order.tracking_code}>
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => onSelect(order.tracking_code)}
                className={cn(
                  "flex w-full flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3 text-start transition-colors md:grid md:gap-3",
                  COLS,
                  selected
                    ? "bg-blush/30 ring-1 ring-inset ring-ribbon/60"
                    : "hover:bg-blush/15",
                )}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="grid size-9 shrink-0 place-items-center rounded-xl bg-blush/60 text-ribbon"
                  >
                    <FileText className="size-4" />
                  </span>
                  <span className="min-w-0">
                    <bdi className="block truncate font-sans text-sm font-bold text-ribbon">
                      #{order.tracking_code}
                    </bdi>
                    <span className="block text-xs text-soft">
                      {timeAgo(order.created_at)}
                    </span>
                  </span>
                </span>

                <span className="min-w-0 truncate text-sm text-cocoa">
                  {order.orders.length > 0 ? shopsLabel(order.orders) : "—"}
                </span>

                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium text-cocoa">
                    {order.recipient_name}
                  </span>
                  <span className="block truncate text-xs text-soft">
                    {order.recipient_area}
                  </span>
                </span>

                <span className="min-w-0 text-xs text-cocoa">
                  {formatDelivery(order.delivery_date, order.delivery_slot)}
                </span>

                <span className="min-w-0">
                  <bdi className="block text-sm font-bold text-ribbon">
                    {ils(order.total_ils)}
                  </bdi>
                  {order.currency !== "ILS" && (
                    <bdi className="block text-xs text-soft">
                      {order.total_due} {order.currency}
                    </bdi>
                  )}
                </span>

                <span>
                  <OrderStatusBadge label={status.label} tone={status.tone} />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}