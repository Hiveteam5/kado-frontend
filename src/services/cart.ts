import { apiPost } from "@/lib/http";
import type { CartLine, CartQuote, CartQuoteDto } from "@/types/cart";

const toNumber = (value: string | null): number | null =>
  value === null ? null : Number(value);

/** بنبعت لكل سطر المنتج والكمية بس (الملاحظة بتروح مع الطلب مش هون) */
export async function fetchCartQuote(
  lines: Pick<CartLine, "productId" | "quantity">[],
  signal?: AbortSignal,
): Promise<CartQuote> {
  const dto = await apiPost<CartQuoteDto>(
    "/cart/quote",
    {
      items: lines.map((l) => ({
        product_id: l.productId,
        quantity: l.quantity,
      })),
    },
    signal,
  );

  return {
    items: dto.items.map((item) => ({
      ...item,
      unit_price_ils: toNumber(item.unit_price_ils),
      line_total_ils: toNumber(item.line_total_ils),
    })),
    subtotal_ils: Number(dto.subtotal_ils),
    service_fee_ils: toNumber(dto.service_fee_ils),
    discount_ils: Number(dto.discount_ils),
    total_ils: Number(dto.total_ils),
  };
}