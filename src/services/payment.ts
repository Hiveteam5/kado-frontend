import { apiGet, apiPatch, apiPost, apiPostForm } from "@/lib/http";
import type {
  Checkout,
  CheckoutDetails,
  CreateCheckoutInput,
  PaymentMethod,
  SubmitPaymentInput,
} from "@/types/payment";

const checkoutPath = (code: string) => `/checkouts/${encodeURIComponent(code)}`;

/** GET /payment-methods (بدون دخول) */
export async function fetchPaymentMethods(
  signal?: AbortSignal,
): Promise<PaymentMethod[]> {
  const dto = await apiGet<{ items: PaymentMethod[] }>(
    "/payment-methods",
    {},
    signal,
  );
  return dto.items;
}

/** POST /checkouts: بيعمل الطلب. كل ضغطة = طلب جديد، فلازم نعطّل الزر وقت الإرسال */
export function createCheckout(
  input: CreateCheckoutInput,
  token: string,
): Promise<Checkout> {
  return apiPost<Checkout>("/checkouts", input, undefined, token);
}

/** PATCH /checkouts/:code: بيغيّر طريقة الدفع لنفس الطلب (بدون وقت إضافي) */
export function changePaymentMethod(
  code: string,
  paymentMethod: string,
  token: string,
): Promise<Checkout> {
  return apiPatch<Checkout>(
    checkoutPath(code),
    { payment_method: paymentMethod },
    undefined,
    token,
  );
}

/** POST /checkouts/:code/payments: "وصلت الدفعة" مع صورة التحويل */
export function submitPayment(
  code: string,
  input: SubmitPaymentInput,
  token: string,
): Promise<Checkout> {
  const form = new FormData();
  form.append("proof", input.proof);
  form.append("sender_phone", input.senderPhone);
  if (input.transactionRef) {
    form.append("transaction_ref", input.transactionRef);
  }
  return apiPostForm<Checkout>(
    `${checkoutPath(code)}/payments`,
    form,
    undefined,
    token,
  );
}

/** GET /checkouts/:code: حالة الطلب (بعد refresh أو بعد الإرسال) */
export function fetchCheckout(
  code: string,
  token: string,
  signal?: AbortSignal,
): Promise<Checkout> {
  return apiGet<Checkout>(checkoutPath(code), {}, signal, token);
}

/** نفس الطلب مع التفاصيل (المستلم، الموعد، الأجزاء) لشاشتي التأكيد والطلبات */
export function fetchCheckoutDetails(
  code: string,
  token: string,
  signal?: AbortSignal,
): Promise<CheckoutDetails> {
  return apiGet<CheckoutDetails>(checkoutPath(code), {}, signal, token);
}