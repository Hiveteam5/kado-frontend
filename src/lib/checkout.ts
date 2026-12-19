import type { CartLine } from "@/types/cart";
import type { DeliveryChoice, GiftOptions } from "@/types/checkout";
import type { CreateCheckoutInput } from "@/types/payment";

const NOTE_MAX = 200; // حد الـ API لملاحظة المنتج للمتجر

export function buildCheckoutInput(
  lines: CartLine[],
  recipientId: number,
  delivery: DeliveryChoice,
  gift: GiftOptions,
  paymentMethod: string,
): CreateCheckoutInput {
  return {
    items: lines.map((line) => ({
      product_id: line.productId,
      quantity: line.quantity,
      ...(line.note && { note: line.note.slice(0, NOTE_MAX) }),
    })),
    recipient_id: recipientId,
    gift_message: gift.message.trim() || null,
    is_anonymous: gift.isAnonymous,
    is_surprise: gift.isSurprise,
    delivery_date: delivery.date,
    delivery_slot: delivery.slot,
    payment_method: paymentMethod,
  };
}