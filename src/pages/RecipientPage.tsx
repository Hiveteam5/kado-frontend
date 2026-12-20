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
import { useRecipientForm } from "@/hooks/useRecipientForm";
import { useRecipients } from "@/hooks/useRecipients";
import { useUpdateRecipient } from "@/hooks/useUpdateRecipient";
import { ApiError } from "@/lib/http";
import {
  recipientToFormValues,
  toNewRecipientInput,
  toUpdateRecipientInput,
} from "@/lib/recipient";

type Mode = "saved" | "new";

const PAGE_PATH = "/checkout/recipient";
const NEXT_PATH = "/checkout/payment";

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
  const updateRecipient = useUpdateRecipient();

  // فورم المستلم الجديد وفورم تعديل المحفوظ منفصلين، حتى ما يضيع اللي انكتب بأحدهم
  const newForm = useRecipientForm();
  const editForm = useRecipientForm();

  const [chosenMode, setChosenMode] = useState<Mode | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const recipients = recipientsQuery.data ?? [];
  const mode: Mode = chosenMode ?? (recipients.length > 0 ? "saved" : "new");
  const selected =
    mode === "saved"
      ? (recipients.find((r) => r.id === recipientId) ?? recipients[0])
      : undefined;
  const isEditingSaved = mode === "saved" && isEditing && Boolean(selected);

  // منطقة المستلم: بتخلّي السيرفر يحسب رسوم التوصيل بالملخّص
  const areaId =
    mode === "saved"
      ? selected?.area.id
      : newForm.values.areaId
        ? Number(newForm.values.areaId)
        : undefined;

  const { data: quote, isFetching } = useCartQuote(lines, areaId);
  const hasUnavailable = quote?.items.some((i) => !i.is_available) ?? false;
  const isSubmitting = createRecipient.isPending || updateRecipient.isPending;
  const canContinue =
    !hasUnavailable &&
    !isSubmitting &&
    !isEditingSaved &&
    (mode === "saved" ? Boolean(selected) : newForm.isValid);

  const handleSelect = (id: number) => {
    setChosenMode("saved");
    setRecipientId(id);
    setIsEditing(false);
    setSubmitError(null);
  };

  const handleNew = () => {
    setChosenMode("new");
    setIsEditing(false);
    setSubmitError(null);
  };

  const handleStartEdit = () => {
    if (!selected) return;
    editForm.reset(recipientToFormValues(selected));
    setSubmitError(null);
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setSubmitError(null);
  };

  const handleSaveEdit = async () => {
    if (!selected) return;
    setSubmitError(null);

    if (!editForm.isValid) {
      editForm.touchAll();
      return;
    }

    // الـ API بيرفض جسم فاضي، فلو ما تغيّر شي بنسكّر التعديل وبس
    const changes = toUpdateRecipientInput(editForm.values, selected);
    if (!changes) {
      setIsEditing(false);
      return;
    }

    try {
      await updateRecipient.mutateAsync({ id: selected.id, changes });
      setIsEditing(false);
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) {
        // انحذف من مكان ثاني: بنحدّث القائمة
        setIsEditing(false);
        void recipientsQuery.refetch();
        setSubmitError("هالمستلم ما عاد موجود، حدّثنا القائمة.");
        return;
      }
      setSubmitError(
        error instanceof Error ? error.message : "ما قدرنا نحفظ التعديل",
      );
    }
  };

  const handleContinue = async () => {
    setSubmitError(null);

    if (mode === "saved") {
      if (!selected || isEditingSaved) return;
      setRecipientId(selected.id);
      navigate(NEXT_PATH);
      return;
    }

    // احتياط: الزر معطّل لو الفورم مش كامل، بس لو انضغط بنظهر كل الأخطاء
    if (!newForm.isValid) {
      newForm.touchAll();
      return;
    }

    try {
      const recipient = await createRecipient.mutateAsync(
        toNewRecipientInput(newForm.values),
      );
      // صار مستلم محفوظ: لو رجعت للصفحة ما بنكرّره
      setRecipientId(recipient.id);
      setChosenMode("saved");
      newForm.reset();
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

  const editActions = (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={handleSaveEdit}
        disabled={updateRecipient.isPending}
        className="inline-flex h-11 items-center justify-center rounded-full bg-ribbon px-6 font-bold text-white transition-colors disabled:cursor-not-allowed disabled:bg-blush disabled:text-ribbon/50"
      >
        {updateRecipient.isPending ? "لحظة..." : "حفظ التعديل"}
      </button>
      <button
        type="button"
        onClick={handleCancelEdit}
        disabled={updateRecipient.isPending}
        className="inline-flex h-11 items-center justify-center rounded-full border-2 border-ribbon px-6 font-bold text-ribbon transition-colors hover:bg-ribbon hover:text-white disabled:opacity-60"
      >
        إلغاء
      </button>
    </div>
  );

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
                    onNew={handleNew}
                  />
                )}

                {mode === "saved" && selected ? (
                  isEditing ? (
                    <RecipientForm
                      title="تعديل المستلم"
                      values={editForm.values}
                      errors={editForm.visibleErrors}
                      areas={areasQuery.data ?? []}
                      isAreasLoading={areasQuery.isPending}
                      isAreasError={areasQuery.isError}
                      onChange={editForm.setField}
                      onBlur={editForm.touch}
                      actions={editActions}
                    />
                  ) : (
                    <RecipientDetails
                      recipient={selected}
                      onEdit={handleStartEdit}
                    />
                  )
                ) : (
                  <RecipientForm
                    values={newForm.values}
                    errors={newForm.visibleErrors}
                    areas={areasQuery.data ?? []}
                    isAreasLoading={areasQuery.isPending}
                    isAreasError={areasQuery.isError}
                    onChange={newForm.setField}
                    onBlur={newForm.touch}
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
                {createRecipient.isPending ? "لحظة..." : "كمّل للدفع"}
                {!createRecipient.isPending && (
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