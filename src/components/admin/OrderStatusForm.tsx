import { useState } from "react";
import { ACTION_LABEL } from "@/lib/adminOrders";
import { cn } from "@/lib/utils";
import type { AdminOrderStatus, StatusUpdateInput } from "@/types/admin";

const NOTE_MAX = 500;
const PHOTO_MAX_BYTES = 5 * 1024 * 1024;
const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];

interface OrderStatusFormProps {
  allowed: AdminOrderStatus[];
  isPending: boolean;
  onSubmit: (input: StatusUpdateInput) => void;
}

export function OrderStatusForm({
  allowed,
  isPending,
  onSubmit,
}: OrderStatusFormProps) {
  const [status, setStatus] = useState<AdminOrderStatus | null>(null);
  const [note, setNote] = useState("");
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoError, setPhotoError] = useState("");

  if (allowed.length === 0) {
    return (
      <p className="text-soft">
        ما في خطوات متاحة هلأ (الطلب مش مدفوع، أو خلص).
      </p>
    );
  }

  const trimmedNote = note.trim();
  const needsPhoto = status === "delivered";
  const needsNote = status === "cancelled";

  const canSubmit =
    status !== null &&
    !isPending &&
    (!needsPhoto || (photo !== null && photoError === "")) &&
    (!needsNote || trimmedNote !== "");

  const choose = (next: AdminOrderStatus) => {
    setStatus(next);
    setPhoto(null);
    setPhotoError("");
  };

  const handlePhoto = (file: File | undefined) => {
    setPhoto(null);
    setPhotoError("");
    if (!file) return;
    if (!PHOTO_TYPES.includes(file.type)) {
      setPhotoError("الصورة لازم تكون JPEG أو PNG أو WebP.");
      return;
    }
    if (file.size > PHOTO_MAX_BYTES) {
      setPhotoError("حجم الصورة أكبر من 5 ميغا.");
      return;
    }
    setPhoto(file);
  };

  return (
    <form
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        if (!status || !canSubmit) return;
        onSubmit({
          status,
          photo: needsPhoto && photo ? photo : undefined,
          note: trimmedNote || undefined,
        });
      }}
    >
      <div className="flex flex-wrap gap-2" role="group" aria-label="الحالة الجديدة">
        {allowed.map((next) => (
          <button
            key={next}
            type="button"
            aria-pressed={status === next}
            disabled={isPending}
            onClick={() => choose(next)}
            className={cn(
              "h-10 rounded-full border-2 px-5 text-sm font-bold transition-colors disabled:opacity-50",
              status === next
                ? "border-ribbon bg-ribbon text-white"
                : "border-line text-ribbon hover:bg-blush",
              next === "cancelled" && status !== next && "text-red-800",
            )}
          >
            {ACTION_LABEL[next]}
          </button>
        ))}
      </div>

      {status === "preparing" && (
        <p className="text-sm text-soft">
          اختاريها بس بعد ما يوافق المتجر على التجهيز.
        </p>
      )}

      {needsPhoto && (
        <div className="grid gap-2">
          <label htmlFor="delivery-photo" className="font-medium text-cocoa">
            صورة التسليم (إجبارية)
          </label>
          <input
            id="delivery-photo"
            type="file"
            accept={PHOTO_TYPES.join(",")}
            onChange={(e) => handlePhoto(e.target.files?.[0])}
            className="text-sm file:me-3 file:rounded-full file:border-0 file:bg-blush file:px-4 file:py-2 file:font-bold file:text-ribbon"
          />
          {photoError && (
            <p role="alert" className="text-sm text-red-700">
              {photoError}
            </p>
          )}
        </div>
      )}

      {status !== null && (
        <div className="grid gap-2">
          <label htmlFor="status-note" className="font-medium text-cocoa">
            {needsNote
              ? "سبب الإلغاء وكيف رح ينرجع المبلغ (إجباري)"
              : "ملاحظة (اختيارية)"}
          </label>
          <textarea
            id="status-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            maxLength={NOTE_MAX}
            rows={3}
            className="rounded-2xl border border-line bg-white p-3 text-cocoa focus-visible:outline-2 focus-visible:outline-ribbon"
          />
          <p className="text-sm text-soft">
            {note.length}/{NOTE_MAX}
            {needsNote && " · الاسترجاع بيتم يدوي برا النظام."}
          </p>
        </div>
      )}

      {status !== null && (
        <button
          type="submit"
          disabled={!canSubmit}
          className="h-11 justify-self-start rounded-full bg-ribbon px-8 font-bold text-white hover:bg-ribbon-deep disabled:opacity-50"
        >
          {isPending ? "لحظة..." : `تأكيد: ${ACTION_LABEL[status]}`}
        </button>
      )}
    </form>
  );
}