import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { OrderSummary } from "@/components/cart/OrderSummary";
import { CheckoutSteps } from "@/components/checkout/CheckoutSteps";
import { DeliverySchedule } from "@/components/checkout/DeliverySchedule";
import { GiftOptionsCard } from "@/components/checkout/GiftOptionsCard";
import { RecipientDetails } from "@/components/checkout/RecipientDetails";
import { RecipientForm } from "@/components/checkout/RecipientForm";
import { RecipientPicker } from "@/components/checkout/RecipientPicker";
import { Container } from "@/components/layout/Container";
import { useAreas } from "@/hooks/useAreas";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { useCartQuote } from "@/hooks/useCartQuote";
import { useCheckout } from "@/hooks/useCheckout";
import { useCreateRecipient } from "@/hooks/useCreateRecipient";
import { useRecipients } from "@/hooks/useRecipients";
import {
  EMPTY_RECIPIENT_FORM,
  toNewRecipientInput,
  validateRecipientForm,
  type RecipientFormErrors,
  type RecipientFormValues,
} from "@/lib/recipient";

type Mode = "saved" | "new";
type FormField = keyof RecipientFormValues;

const PAGE_PATH = "/checkout/recipient";
const NEXT_PATH = "/checkout/payment";
const ALL_FIELDS = Object.keys(EMPTY_RECIPIENT_FORM) as FormField[];

function Notice({ children }: { children: React.ReactNode }) {
  return (
    <main className="flex-1 py-16">
      <Container>
        <p role="status" className="text-soft">
          {children}
        </p>
      </Container>
    </main>
  );
}

export function RecipientPage() {
  const navigate = useNavigate();
  const { session, isLoading: isAuthLoading, isBlocked } = useAuth();
  const { lines } = useCart();
  const {
    recipientId,
    delivery,
    gift,
    setRecipientId,
    setDelivery,
    setGift,
  } = useCheckout();

  const recipientsQuery = useRecipients();
  const areasQuery = useAreas();
  const createRecipient = useCreateRecipient();

  const [chosenMode, setChosenMode] = useState<Mode | null>(null);
  const [form, setForm] = useState<RecipientFormValues>(EMPTY_RECIPIENT_FORM);
  const [touched, setTouched] = useState<ReadonlySet<FormField>>(new Set());
  const [submitError, setSubmitError] = useState<string | null>(null);

  const recipients = recipientsQuery.data ?? [];
  const mode: Mode = chosenMode ?? (recipients.length > 0 ? "saved" : "new");
  const selected =
    mode === "saved"
      ? (recipients.find((r) => r.id === recipientId) ?? recipients[0])
      : undefined;

  // الأخطاء بتنحسب من الفورم نفسه، وبتنعرض بس للحقول اللي انلمست
  const formErrors = validateRecipientForm(form);
  const isFormValid = Object.keys(formErrors).length === 0;
  const visibleErrors = Object.fromEntries(
    Object.entries(formErrors).filter(([field]) =>
      touched.has(field as FormField),
    ),
  ) as RecipientFormErrors;

  // منطقة المستلم: بتخلّي السيرفر يحسب رسوم التوصيل بالملخّص
  const areaId =
    mode === "saved"
      ? selected?.area.id
      : form.areaId
        ? Number(form.areaId)
        : undefined;

  const { data: quote, isFetching } = useCartQuote(lines, areaId);
  const hasUnavailable = quote?.items.some((i) => !i.is_available) ?? false;
  const isSubmitting = createRecipient.isPending;
  const canContinue =
    !hasUnavailable &&
    !isSubmitting &&
    (mode === "saved" ? Boolean(selected) : isFormValid);

  const handleFormChange = (field: FormField, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleBlur = (field: FormField) =>
    setTouched((prev) => new Set(prev).add(field));

  const handleSelect = (id: number) => {
    setChosenMode("saved");
    setRecipientId(id);
  };

  const handleContinue = async () => {
    setSubmitError(null);

    if (mode === "saved") {
      if (!selected) return;
      setRecipientId(selected.id);
      navigate(NEXT_PATH);
      return;
    }

    // احتياط: الزر معطّل لو الفورم مش كامل، بس لو انضغط بنظهر كل الأخطاء
    if (!isFormValid) {
      setTouched(new Set(ALL_FIELDS));
      return;
    }

    try {
      const recipient = await createRecipient.mutateAsync(
        toNewRecipientInput(form),
      );
      // صار مستلم محفوظ: لو رجعت للصفحة ما بنكرّره
      setRecipientId(recipient.id);
      setChosenMode("saved");
      setForm(EMPTY_RECIPIENT_FORM);
      setTouched(new Set());
      navigate(NEXT_PATH);
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "ما قدرنا نحفظ المستلم",
      );
    }
  };

  if (isAuthLoading) return <Notice>لحظة...</Notice>;
  if (!session) {
    return (
      <Navigate to={`/login?next=${encodeURIComponent(PAGE_PATH)}`} replace />
    );
  }
  if (isBlocked) {
    return <Notice>تم إيقاف هذا الحساب، تواصل مع الدعم.</Notice>;
  }
  if (lines.length === 0) return <Navigate to="/cart" replace />;

  return (
    <main className="flex flex-1 flex-col">
      <Container className="flex flex-1 flex-col gap-6 pb-16 pt-6 lg:pt-7">
        <h1 className="sr-only">المستلم والتوصيل</h1>

        <CheckoutSteps current={2} />

        <div className="grid gap-6 lg:grid-cols-[1fr_380px] lg:items-start lg:gap-8">
          <div className="flex flex-col gap-4">
            {recipientsQuery.isPending ? (
              <p
                role="status"
                className="rounded-3xl border border-line bg-white p-5 text-soft"
              >
                عم نحمّل المستلمين...
              </p>
            ) : recipientsQuery.isError ? (
              <div
                role="alert"
                className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-line bg-mist p-4"
              >
                <p className="text-ribbon">ما قدرنا نحمّل المستلمين.</p>
                <button
                  type="button"
                  onClick={() => recipientsQuery.refetch()}
                  className="h-10 rounded-full bg-ribbon px-5 font-bold text-white"
                >
                  جرّب مرة ثانية
                </button>
              </div>
            ) : (
              <>
                {recipients.length > 0 && (
                  <RecipientPicker
                    recipients={recipients}
                    selectedId={selected?.id ?? null}
                    isNewSelected={mode === "new"}
                    onSelect={handleSelect}
                    onNew={() => setChosenMode("new")}
                  />
                )}

                {mode === "saved" && selected ? (
                  <RecipientDetails recipient={selected} />
                ) : (
                  <RecipientForm
                    values={form}
                    errors={visibleErrors}
                    areas={areasQuery.data ?? []}
                    isAreasLoading={areasQuery.isPending}
                    isAreasError={areasQuery.isError}
                    onChange={handleFormChange}
                    onBlur={handleBlur}
                  />
                )}
              </>
            )}

            <DeliverySchedule value={delivery} onChange={setDelivery} />
            <GiftOptionsCard value={gift} onChange={setGift} />

            {submitError && (
              <p
                role="alert"
                className="rounded-2xl border border-line bg-mist p-3 text-ribbon"
              >
                {submitError}
              </p>
            )}

            <div className="flex flex-col-reverse items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
              <Link
                to="/cart"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border-2 border-ribbon px-6 font-bold text-ribbon transition-colors hover:bg-ribbon hover:text-white"
              >
                <ChevronRight
                  className="size-5"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
                رجوع للسلة
              </Link>

              <button
                type="button"
                onClick={handleContinue}
                disabled={!canContinue}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ribbon px-8 text-lg font-bold text-white transition-colors disabled:cursor-not-allowed disabled:bg-blush disabled:text-ribbon/50"
              >
                {isSubmitting ? "لحظة..." : "كمّل للدفع"}
                {!isSubmitting && (
                  <ChevronLeft
                    className="size-5"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                )}
              </button>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28">
            <OrderSummary quote={quote} isUpdating={isFetching} />
          </aside>
        </div>
      </Container>
    </main>
  );
}