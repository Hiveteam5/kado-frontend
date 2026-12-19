import { Gift } from "lucide-react";
import { Link } from "react-router-dom";
import { OrderStatusBadge } from "@/components/order/OrderStatusBadge";
import { currencyName } from "@/config/currencies";
import { formatOrderDate } from "@/lib/date";
import { orderAction, shopsLabel, summarizeOrder } from "@/lib/orders";
import type { OrderListItem } from "@/types/orders";

/** أعمدة الجدول: الطلب | التاريخ | المبلغ | الحالة */
export const ORDER_GRID =
  "md:grid-cols-[minmax(0,1fr)_9rem_10rem_11rem] md:items-center";

export function OrderRow({ order }: { order: OrderListItem }) {
  const summary = summarizeOrder(order.status, order.orders);
  const action = orderAction(order);

  return (
    <li className={`grid gap-3 p-4 md:gap-4 md:p-5 ${ORDER_GRID}`}>
      <div className="flex items-center gap-3">
        <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-blush text-ribbon">
          <Gift className="size-6" strokeWidth={1.75} aria-hidden="true" />
        </span>
        <div className="min-w-0">
                    <p dir="ltr" className="text-start font-bold whitespace-nowrap text-cocoa">
            #{order.tracking_code}
          </p>
          <p className="truncate text-sm text-soft">
            لـ {order.recipient_name} · من {shopsLabel(order.orders)}
          </p>
        </div>
      </div>

      <p className="text-sm text-soft">
        <span className="md:hidden">تاريخ الطلب: </span>
        {formatOrderDate(order.created_at)}
      </p>

      <p className="font-bold text-cocoa">
        {order.total_due} {currencyName(order.currency)}
      </p>

      <div className="grid justify-items-start gap-1">
        <OrderStatusBadge label={summary.label} tone={summary.tone} />
        <Link
          to={action.to}
          className="text-sm font-bold text-ribbon underline underline-offset-4 hover:text-ribbon-deep"
        >
          {action.label}
        </Link>
      </div>
    </li>
  );
}