import { useCallback, useEffect, useRef, useState } from "react";
import {
  Link,
  Navigate,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import { CheckoutSteps } from "@/components/checkout/CheckoutSteps";
import { Container } from "@/components/layout/Container";
import { PaymentCountdown } from "@/components/payment/PaymentCountdown";
import { PaymentMethodPicker } from "@/components/payment/PaymentMethodPicker";
import { PaymentRejectedNotice } from "@/components/payment/PaymentRejectedNotice";
import { PaymentStatusNotice } from "@/components/payment/PaymentStatusNotice";
import { PaymentSummary } from "@/components/payment/PaymentSummary";
import { ProofUpload } from "@/components/payment/ProofUpload";
import { TransferDetails } from "@/components/payment/TransferDetails";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { useChangePaymentMethod } from "@/hooks/useChangePaymentMethod";
import { useCheckout } from "@/hooks/useCheckout";
import { useCheckoutOrder } from "@/hooks/useCheckoutOrder";
import { useCreateCheckout } from "@/hooks/useCreateCheckout";
import { usePaymentMethods } from "@/hooks/usePaymentMethods";
import { useSubmitPayment } from "@/hooks/useSubmitPayment";
import { buildCheckoutInput } from "@/lib/checkout";
import {
  EMPTY_PROOF_FORM,
  toSubmitPaymentInput,
  validateProofForm,
  type ProofFormValues,
} from "@/lib/payment";

const BUTTON_BASE =
  "inline-flex h-12 items-center justify-center rounded-full px-8 font-bold transition-colors";

/** رسالة الخطأ + رابط الحل حسب كود الـ API */
function ErrorNotice({ error }: { error: unknown }) {
  const code = (error as { code?: string } | null)?.code;
  const message =
    error instanceof Error ? error.message : "صار خطأ، جرّبي مرة ثانية";

  return (
    <div
      role="alert"
      className="rounded-2xl border border-red-300 bg-red-50 p-4 text-sm text-red-900"
    >
      <p className="font-bold">{message}</p>
      {code === "PRODUCTS_UNAVAILABLE" && (
        <Link to="/cart" className="underline">
          رجوع للسلة
        </Link>
      )}
      {code === "AREA_UNAVAILABLE" && (
        <Link to="/checkout/recipient" className="underline">
          اختاري مستلم ثاني
        </Link>
      )}
    </div>
  );
}

export function PaymentPage() {
  const { code } = useParams<{ code: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const { token, isLoading: isAuthLoading } = useAuth();
  const { lines, clear } = useCart();
  const { recipientId, delivery, gift, reset } = useCheckout();

  const methodsQuery = usePaymentMethods();
  const orderQuery = useCheckoutOrder(code);
  const createCheckout = useCreateCheckout();
  const changeMethod = useChangePaymentMethod(code ?? "");
  const submitPayment = useSubmitPayment(code ?? "");

  const [proof, setProof] = useState<ProofFormValues>(EMPTY_PROOF_FORM);
  const { refetch } = orderQuery;
  const handleExpire = useCallback(() => void refetch(), [refetch]);

  /* لسا ما فرّغنا السلة: بننتظر لحد ما صفحة الطلب تنفتح فعلاً
     (التنقل بيتأخر لحظة، ولو فرّغناها قبل بتطردنا الحراسة للسلة) */
  const justPlaced = useRef(false);
  useEffect(() => {
    if (code && justPlaced.current) {
      justPlaced.current = false;
      clear();
      reset();
    }
  }, [code, clear, reset]);

  /* ---------- حراسة ---------- */
  if (isAuthLoading) return null;
  if (!token) {
    const next = encodeURIComponent(location.pathname);
    return <Navigate to={`/login?next=${next}`} replace />;
  }
  if (!code) {
    if (lines.length === 0) return <Navigate to="/cart" replace />;
    if (recipientId === null) {
      return <Navigate to="/checkout/recipient" replace />;
    }
  }

  const order = orderQuery.data;
  const isSending =
    createCheckout.isPending || changeMethod.isPending || submitPayment.isPending;

  const handleSelectMethod = (methodCode: string) => {
    if (!code) {
      if (recipientId === null) return;
      createCheckout.mutate(
        buildCheckoutInput(lines, recipientId, delivery, gift, methodCode),
        {
          onSuccess: (created) => {
            justPlaced.current = true;
            navigate(`/checkout/payment/${created.tracking_code}`, {
              replace: true,
            });
          },
        },
      );
      return;
    }
    if (order?.payment_method.code === methodCode) return;
    changeMethod.mutate(methodCode);
  };

  const errors = validateProofForm(proof);
  const canSubmit = Object.keys(errors).length === 0 && !isSending;

  const handleSubmit = () => {
    const input = toSubmitPaymentInput(proof);
    if (input) submitPayment.mutate(input);
  };

  const actionError =
    createCheckout.error ?? changeMethod.error ?? submitPayment.error;

  /* ---------- المحتوى ---------- */
  let content;

  if (code && orderQuery.isPending) {
    content = <p className="py-16 text-center text-soft">عم نحمّل طلبك…</p>;
  } else if (code && orderQuery.isError) {
    content = (
      <div className="grid gap-4 py-8">
        <ErrorNotice error={orderQuery.error} />
        <Link
          to="/orders"
          className={`${BUTTON_BASE} justify-self-start border-2 border-ribbon text-ribbon hover:bg-blush`}
        >
          طلباتي
        </Link>
      </div>
    );
  } else if (code && order?.status === "payment_review") {
    content = <Navigate to={`/checkout/confirmation/${code}`} replace />;
  } else if (order && order.status !== "awaiting_payment") {
    content = <PaymentStatusNotice checkout={order} />;
  } else {
    const rejected = order?.last_payment?.status === "rejected";

    content = (
      <div
        className={`grid items-start gap-6 ${order ? "lg:grid-cols-[1fr_22rem]" : ""}`}
      >
        <div className="grid gap-5">
          {order && (
            <PaymentCountdown
              dueAt={order.payment_due_at}
              onExpire={handleExpire}
            />
          )}

          {rejected && (
            <PaymentRejectedNotice
              reason={order?.last_payment?.rejection_reason ?? null}
            />
          )}

          <PaymentMethodPicker
            methods={methodsQuery.data ?? []}
            selectedCode={order?.payment_method.code ?? null}
            disabled={isSending || methodsQuery.isPending}
            onSelect={handleSelectMethod}
          />

          {order && (
            <>
              <TransferDetails checkout={order} />
              <ProofUpload
                values={proof}
                errors={errors}
                disabled={isSending}
                onChange={(patch) => setProof((prev) => ({ ...prev, ...patch }))}
              />
            </>
          )}

          {actionError && <ErrorNotice error={actionError} />}

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
            {order ? (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!canSubmit}
                className={`${BUTTON_BASE} bg-ribbon text-white hover:bg-ribbon-deep disabled:bg-blush disabled:text-ribbon/50`}
              >
                {submitPayment.isPending ? "عم نبعت…" : "أكّد الدفع ✓"}
              </button>
            ) : (
              <span />
            )}

            {!order && (
              <Link
                to="/checkout/recipient"
                className={`${BUTTON_BASE} border-2 border-ribbon text-ribbon hover:bg-blush`}
              >
                رجوع للمستلم
              </Link>
            )}
          </div>
        </div>

        {order && <PaymentSummary checkout={order} />}
      </div>
    );
  }

  return (
    <main className="flex-1 py-8 text-cocoa md:py-12">
      <Container>
        <div className="grid gap-6">
          <CheckoutSteps current={3} />
          {content}
        </div>
      </Container>
    </main>
  );
}