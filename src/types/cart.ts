// ما بنخزّنه بمتصفح الزبون (localStorage)
export interface CartLine {
  id: string; // معرّف السطر: نفس المنتج ممكن يكون بسطرين بملاحظات مختلفة
  productId: number;
  quantity: number;
  note: string;
  name: string; // لقطة وقت الإضافة، نعرضها لو المنتج صار مش متوفر
}

// جواب POST /cart/quote (كما هو من الـ API)
export interface CartQuoteLineDto {
  product_id: number;
  quantity: number;
  is_available: boolean;
  name: string | null;
  image_url: string | null;
  shop: { id: number; name: string } | null;
  unit_price_ils: string | null;
  line_total_ils: string | null;
}

export interface CartQuoteDto {
  items: CartQuoteLineDto[];
  subtotal_ils: string;
  delivery_fee_ils: string | null; // دايماً null بالسلة، بنتجاهله
  service_fee_ils: string | null;
  discount_ils: string;
  total_ils: string;
}

// بعد تحويل المبالغ لأرقام
export interface CartQuoteLine
  extends Omit<CartQuoteLineDto, "unit_price_ils" | "line_total_ils"> {
  unit_price_ils: number | null;
  line_total_ils: number | null;
}

export interface CartQuote {
  items: CartQuoteLine[]; // بنفس ترتيب سطور السلة
  subtotal_ils: number;
  service_fee_ils: number | null; // null = الرسوم لسا مش محددة
  discount_ils: number;
  total_ils: number;
}