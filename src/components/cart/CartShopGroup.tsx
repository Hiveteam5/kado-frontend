import { Store } from "lucide-react";
import type { CartGroup } from "@/lib/cart";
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
  return (
    <section
      aria-label={group.title ?? "هدايا السلة"}
      className="overflow-hidden rounded-3xl border border-line bg-white"
    >
      {group.title && (
        <header className="flex items-center gap-2 border-b border-blush bg-mist px-4 py-3">
          <Store className="size-5 text-ribbon" strokeWidth={2} aria-hidden="true" />
          <h2 className="text-base font-bold text-ribbon">{group.title}</h2>
        </header>
      )}

      <ul className="divide-y divide-blush">
        {group.entries.map(({ line, quote }) => (
          <li key={line.id}>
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