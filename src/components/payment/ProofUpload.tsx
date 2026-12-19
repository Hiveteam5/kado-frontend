import { ImagePlus, Lock, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type DragEvent } from "react";
import { CheckoutSection } from "@/components/checkout/CheckoutSection";
import { ProofError, prepareProof } from "@/lib/image";
import {
  TRANSACTION_REF_MAX,
  type ProofFormErrors,
  type ProofFormValues,
} from "@/lib/payment";
import { cn } from "@/lib/utils";

interface ProofUploadProps {
  values: ProofFormValues;
  errors: ProofFormErrors;
  /** عم نبعت للسيرفر */
  disabled: boolean;
  onChange: (patch: Partial<ProofFormValues>) => void;
}

const FIELD_CLASS =
  "h-12 w-full rounded-xl border border-line bg-white px-4 text-cocoa outline-none transition-colors placeholder:text-soft/60 focus-visible:border-ribbon focus-visible:ring-2 focus-visible:ring-ribbon/30 disabled:opacity-60";

export function ProofUpload({
  values,
  errors,
  disabled,
  onChange,
}: ProofUploadProps) {
  const phoneId = useId();
  const refId = useId();

  const [phoneTouched, setPhoneTouched] = useState(false);
  const [isPreparing, setIsPreparing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const previewRef = useRef<string | null>(null);

  const replacePreview = (file: File | null) => {
    if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    previewRef.current = file ? URL.createObjectURL(file) : null;
    setPreviewUrl(previewRef.current);
  };

  useEffect(
    () => () => {
      if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    },
    [],
  );

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setFileError(null);
    setIsPreparing(true);
    try {
      const prepared = await prepareProof(file);
      replacePreview(prepared);
      onChange({ file: prepared });
    } catch (error) {
      setFileError(
        error instanceof ProofError
          ? error.message
          : "ما قدرنا نقرا الصورة، جرّبي صورة ثانية",
      );
    } finally {
      setIsPreparing(false);
    }
  };

  const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setIsDragging(false);
    if (!disabled) void handleFile(event.dataTransfer.files[0]);
  };

  const removeFile = () => {
    replacePreview(null);
    onChange({ file: null });
  };

  const phoneError = phoneTouched ? errors.senderPhone : undefined;

  return (
    <CheckoutSection title="ارفعي إثبات التحويل">
      {values.file && previewUrl ? (
        <div className="flex items-center gap-4 rounded-2xl border border-line bg-mist p-3">
          <img
            src={previewUrl}
            alt="صورة التحويل"
            className="size-20 shrink-0 rounded-xl object-cover"
          />
          <div className="min-w-0 flex-1">
            <p dir="ltr" className="truncate text-start font-bold text-cocoa">
              {values.file.name}
            </p>
            <p className="text-sm text-soft">
              {(values.file.size / 1024).toFixed(0)} KB
            </p>
          </div>
          <button
            type="button"
            onClick={removeFile}
            disabled={disabled}
            aria-label="شيلي الصورة"
            className="flex size-9 shrink-0 items-center justify-center rounded-full border border-line text-ribbon transition-colors hover:bg-white disabled:opacity-60"
          >
            <X className="size-4" strokeWidth={2.5} aria-hidden="true" />
          </button>
        </div>
      ) : (
        <label
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={cn(
            "flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed p-8 text-center transition-colors has-focus-visible:ring-2 has-focus-visible:ring-ribbon/40",
            isDragging ? "border-ribbon bg-mist" : "border-line hover:bg-mist",
            (disabled || isPreparing) && "pointer-events-none opacity-60",
          )}
        >
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            disabled={disabled || isPreparing}
            onChange={(event) => {
              void handleFile(event.target.files?.[0]);
              event.target.value = "";
            }}
            className="sr-only"
          />
          <ImagePlus
            className="size-8 text-ribbon"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span className="font-bold text-cocoa">
            {isPreparing ? "عم نجهّز الصورة…" : "اضغطي أو اسحبي صورة التحويل هون"}
          </span>
          <span className="text-sm text-soft">JPG أو PNG أو WebP</span>
        </label>
      )}

      {fileError && (
        <p role="alert" className="text-sm text-red-700">
          {fileError}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <label htmlFor={phoneId} className="text-sm font-bold text-cocoa">
            رقم الجوال اللي حوّلتي منه
          </label>
          <input
            id={phoneId}
            type="tel"
            inputMode="tel"
            dir="ltr"
            autoComplete="tel"
            placeholder="+201001234567"
            value={values.senderPhone}
            disabled={disabled}
            aria-invalid={Boolean(phoneError)}
            onChange={(event) => onChange({ senderPhone: event.target.value })}
            onBlur={() => setPhoneTouched(true)}
            className={cn(FIELD_CLASS, "text-start", phoneError && "border-red-600")}
          />
          {phoneError && (
            <p role="alert" className="text-sm text-red-700">
              {phoneError}
            </p>
          )}
        </div>

        <div className="grid gap-1.5">
          <label htmlFor={refId} className="text-sm font-bold text-cocoa">
            رقم العملية (اختياري)
          </label>
          <input
            id={refId}
            type="text"
            dir="ltr"
            maxLength={TRANSACTION_REF_MAX}
            value={values.transactionRef}
            disabled={disabled}
            onChange={(event) => onChange({ transactionRef: event.target.value })}
            className={cn(FIELD_CLASS, "text-start")}
          />
        </div>
      </div>

      <p className="flex items-center gap-2 text-sm text-soft">
        <Lock className="size-4 shrink-0" aria-hidden="true" />
        الإثبات بيشوفه فريق المراجعة بس.
      </p>
    </CheckoutSection>
  );
}