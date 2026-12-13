import { Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { QuantityStepper } from "@/components/product/QuantityStepper";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { CartLine, CartQuoteLine } from "@/types/cart";

interface CartLineItemProps {
  line: CartLine;
  /** undefined = لسا عم نحمّل الأسعار */
  quote?: CartQuoteLine;
  onQuantityChange: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
}

export function CartLineItem({
  line,
  quote,
  onQuantityChange,
  onRemove,
}: CartLineItemProps) {
  const isUnavailable = quote?.is_available === false;
  const name = quote?.name ?? line.name;
  const href = `/products/${line.productId}`;

  return (
    <article className="flex gap-4 p-4">
      <div
        className={cn(
          "size-20 shrink-0 overflow-hidden rounded-2xl bg-blush md:size-24",
          isUnavailable && "opacity-50",
        )}
      >
        {quote?.image_url ? (
          <img
            src={quote.image_url}
            alt={name}
            loading="lazy"
            className="size-full object-cover"
          />
        ) : (
          <div
            role="img"
            aria-label={name}
            className="size-full bg-[length:40px] bg-center"
            style={{ backgroundImage: "url(/pattern-tile.png)" }}
          />
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-3">
          <h3
            className={cn(
              "text-base font-bold leading-7 text-cocoa md:text-[17px]",
              isUnavailable && "text-soft line-through",
            )}
          >
            {isUnavailable ? (
              name
            ) : (
              <Link to={href} className="hover:underline">
                {name}
              </Link>
            )}
          </h3>

          <button
            type="button"
            onClick={() => onRemove(line.id)}
            aria-label={`حذف ${name} من السلة`}
            className="flex shrink-0 items-center gap-1.5 text-sm font-medium text-soft transition-colors hover:text-ribbon"
          >
            <Trash2 className="size-5" strokeWidth={2} aria-hidden="true" />
            <span className="max-md:sr-only">حذف</span>
          </button>
        </div>

        {isUnavailable ? (
          <p className="text-sm font-medium text-ribbon">
            هالهدية ما عاد متوفرة، احذفها من السلة عشان تكمّل.
          </p>
        ) : (
          <>
            {line.note && (
              <p className="text-sm text-soft">
                كلمتك مع الهدية: <span className="text-cocoa">{line.note}</span>
              </p>
            )}

            <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
              <QuantityStepper
                value={line.quantity}
                onChange={(q) => onQuantityChange(line.id, q)}
              />

              <div className="text-end">
                <p className="font-sans text-xl font-bold leading-none text-ribbon">
                  {quote?.line_total_ils != null
                    ? formatPrice(quote.line_total_ils)
                    : "—"}
                </p>
                {quote?.unit_price_ils != null && line.quantity > 1 && (
                  <p className="mt-1 text-sm text-soft">
                    {formatPrice(quote.unit_price_ils)} للقطعة
                  </p>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </article>
  );
}