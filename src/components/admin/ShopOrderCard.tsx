import { AdminCard } from "@/components/admin/AdminCard";
import { OrderStatusBadge } from "@/components/order/OrderStatusBadge";
import { formatDateTime } from "@/lib/format";
import { ils, PART_LABEL, PART_TONE } from "@/lib/adminOrders";
import type { AdminShopOrder } from "@/types/admin";

export function ShopOrderCard({ order }: { order: AdminShopOrder }) {
  return (
    <AdminCard>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-xl text-ribbon">{order.shop_name}</h3>
        <OrderStatusBadge
          label={PART_LABEL[order.status]}
          tone={PART_TONE[order.status]}
        />
      </div>

      <ul className="divide-y divide-line">
        {order.items.map((item, index) => (
          <li
            key={`${item.product_id}-${index}`}
            className="flex flex-wrap items-baseline justify-between gap-2 py-2"
          >
            <div>
              <p className="font-bold text-cocoa">
                {item.name} × {item.quantity}
              </p>
              {item.note && (
                <p className="text-sm text-soft">ملاحظة: {item.note}</p>
              )}
            </div>
            <span className="font-medium text-ribbon">
              {ils(item.unit_price_ils)}
            </span>
          </li>
        ))}
      </ul>
      <p className="text-end font-bold text-ribbon">
        مجموع المتجر: {ils(order.subtotal_ils)}
      </p>

      {order.delivery_photo_url && (
        <a
          href={order.delivery_photo_url}
          target="_blank"
          rel="noreferrer"
          className="grid w-40 gap-1 text-sm text-soft"
        >
          <img
            src={order.delivery_photo_url}
            alt={`صورة تسليم ${order.shop_name}`}
            loading="lazy"
            className="aspect-square rounded-2xl object-cover"
          />
          {order.delivered_at && formatDateTime(order.delivered_at)}
        </a>
      )}

      {order.history.length > 0 && (
        <ol className="grid gap-2 border-t border-line pt-4">
          {order.history.map((entry, index) => (
            <li key={index} className="text-sm">
              <span className="font-bold text-cocoa">
                {PART_LABEL[entry.status]}
              </span>
              <span className="text-soft">
                {" · "}
                {formatDateTime(entry.created_at)}
                {" · "}
                {entry.changed_by?.name ?? "النظام"}
              </span>
              {entry.note && <p className="text-soft">{entry.note}</p>}
            </li>
          ))}
        </ol>
      )}
    </AdminCard>
  );
}