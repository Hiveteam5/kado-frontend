import { apiPost } from "@/lib/http";
import type { CartLine, CartQuote, CartQuoteDto } from "@/types/cart";

const toNumber = (value: string | null): number | null =>
  value === null ? null : Number(value);

interface QuoteOptions {
  /** منطقة المستلم (من GET /areas): بتخلّي الـ API يحسب رسوم التوصيل */
  areaId?: number;
  signal?: AbortSignal;
}

/** بنبعت لكل سطر المنتج والكمية بس (الملاحظة بتروح مع الطلب مش هون) */
export async function fetchCartQuote(
  lines: Pick<CartLine, "productId" | "quantity">[],
  { areaId, signal }: QuoteOptions = {},
): Promise<CartQuote> {
  const dto = await apiPost<CartQuoteDto>(
    "/cart/quote",
    {
      items: lines.map((l) => ({
        product_id: l.productId,
        quantity: l.quantity,
      })),
      ...(areaId !== undefined && { area_id: areaId }),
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
    delivery_fee_ils: toNumber(dto.delivery_fee_ils),
    service_fee_ils: toNumber(dto.service_fee_ils),
    discount_ils: Number(dto.discount_ils),
    total_ils: Number(dto.total_ils),
  };
}