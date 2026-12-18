import { Store } from "lucide-react";
import { UNAVAILABLE_KEY, type CartGroup } from "@/lib/cart";
import { CartLineItem } from "./CartLineItem";

interface CartShopGroupProps {
  group: CartGroup;
  onQuantityChange: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
}

export function CartShopGroup({
  group,
  onQuantityChange,
  onRemove,
}: CartShopGroupProps) {
  const isShop = group.key !== UNAVAILABLE_KEY;

  return (
    <section
      aria-label={group.title ?? "هدايا السلة"}
      className="min-w-0 overflow-hidden rounded-3xl border border-line bg-white"
    >
      {group.title && (
        <header className="flex flex-wrap items-center gap-3 border-b border-blush px-4 py-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blush text-ribbon">
            <Store className="size-5" strokeWidth={2} aria-hidden="true" />
          </span>

          <div className="min-w-0 flex-1">
            <h2 className="truncate text-base font-bold text-ribbon">
              {group.title}
            </h2>
            {isShop && (
              <p className="text-sm text-soft">بيجهّز ويوصّل لحاله</p>
            )}
          </div>

          {isShop && (
            <span className="ms-auto inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-[11px] font-medium text-ribbon sm:px-3 sm:text-xs">
              شحنة منفصلة
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-ribbon"
              />
            </span>
          )}
        </header>
      )}

      <ul className="divide-y divide-blush">
        {group.entries.map(({ line, quote }) => (
          <li key={line.id} className="min-w-0">
            <CartLineItem
              line={line}
              quote={quote}
              onQuantityChange={onQuantityChange}
              onRemove={onRemove}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}