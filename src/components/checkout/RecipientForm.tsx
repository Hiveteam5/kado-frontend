import { ChevronDown } from "lucide-react";
import { formatPrice } from "@/lib/format";
import {
  RECIPIENT_LIMITS,
  type RecipientFormErrors,
  type RecipientFormValues,
} from "@/lib/recipient";
import { cn } from "@/lib/utils";
import type { Area } from "@/types/checkout";
import { CheckoutSection } from "./CheckoutSection";

const INPUT =
  "h-12 w-full rounded-xl border border-line bg-white px-4 text-base text-cocoa placeholder:text-soft focus-visible:outline-2 focus-visible:outline-ribbon aria-[invalid=true]:border-ribbon";

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}

function Field({ id, label, error, optional, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-bold text-cocoa">
        {label}
        {optional && (
          <span className="ms-1 font-normal text-soft">(اختياري)</span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-ribbon">
          {error}
        </p>
      )}
    </div>
  );
}

interface RecipientFormProps {
  values: RecipientFormValues;
  /** الأخطاء اللي بتنعرض بس (للحقول اللي انلمست) */
  errors: RecipientFormErrors;
  areas: Area[];
  isAreasLoading: boolean;
  isAreasError: boolean;
  onChange: (field: keyof RecipientFormValues, value: string) => void;
  /** لما الزبون يطلع من الحقل */
  onBlur: (field: keyof RecipientFormValues) => void;
  /** عنوان البطاقة (بالتعديل: "تعديل المستلم") */
  title?: string;
  /** أزرار تحت الحقول (حفظ وإلغاء بالتعديل) */
  actions?: React.ReactNode;
}

export function RecipientForm({
  values,
  errors,
  areas,
  isAreasLoading,
  isAreasError,
  onChange,
  onBlur,
  title = "العنوان",
  actions,
}: RecipientFormProps) {
  const selectedArea = areas.find((a) => String(a.id) === values.areaId);

  // حقل نص عادي (دالة بترجّع JSX، مش كومبوننت، عشان ما يعاد تركيبه مع كل كتابة)
  const text = (
    field: keyof RecipientFormValues,
    label: string,
    extra: {
      placeholder?: string;
      optional?: boolean;
      maxLength?: number;
      phone?: boolean;
    } = {},
  ) => {
    const id = `recipient-${field}`;
    return (
      <Field id={id} label={label} error={errors[field]} optional={extra.optional}>
        <input
          id={id}
          type={extra.phone ? "tel" : "text"}
          inputMode={extra.phone ? "tel" : undefined}
          dir={extra.phone ? "ltr" : undefined}
          value={values[field]}
          maxLength={extra.maxLength}
          placeholder={extra.placeholder}
          aria-invalid={errors[field] ? true : undefined}
          aria-describedby={errors[field] ? `${id}-error` : undefined}
          onChange={(e) => onChange(field, e.target.value)}
          onBlur={() => onBlur(field)}
          className={cn(INPUT, extra.phone && "text-end")}
        />
      </Field>
    );
  };

  return (
    <CheckoutSection title={title}>
      <div className="grid gap-4 md:grid-cols-2">
        {text("name", "اسم المستلم", {
          placeholder: "مثلاً: أم محمد",
          maxLength: RECIPIENT_LIMITS.name,
        })}
        {text("relation", "صلة القرابة", {
          placeholder: "مثلاً: أمي",
          optional: true,
          maxLength: RECIPIENT_LIMITS.relation,
        })}

        {text("phone", "رقم جوال المستلم", {
          placeholder: "05X XXX XXXX",
          phone: true,
        })}

        <Field id="recipient-areaId" label="المنطقة" error={errors.areaId}>
          <div className="relative">
            <select
              id="recipient-areaId"
              value={values.areaId}
              disabled={isAreasLoading || areas.length === 0}
              aria-invalid={errors.areaId ? true : undefined}
              aria-describedby={
                errors.areaId ? "recipient-areaId-error" : undefined
              }
              onChange={(e) => onChange("areaId", e.target.value)}
              onBlur={() => onBlur("areaId")}
              className={cn(INPUT, "appearance-none pe-10 disabled:opacity-60")}
            >
              <option value="">
                {isAreasLoading ? "عم نحمّل المناطق..." : "اختار المنطقة"}
              </option>
              {areas.map((area) => (
                <option key={area.id} value={area.id}>
                  {area.city} · {area.name}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute inset-y-0 end-3 my-auto size-5 text-soft"
              strokeWidth={2}
              aria-hidden="true"
            />
          </div>
          {isAreasError && (
            <p role="alert" className="text-sm text-ribbon">
              ما قدرنا نحمّل المناطق، حدّثي الصفحة وجرّبي مرة ثانية.
            </p>
          )}
          {selectedArea && (
            <p className="text-sm text-soft">
              رسوم التوصيل لهالمنطقة:{" "}
              <span className="font-bold text-ribbon">
                {formatPrice(selectedArea.delivery_fee_ils)}
              </span>
            </p>
          )}
        </Field>

        {text("address", "الشارع والبناية", {
          placeholder: "اسم الشارع، رقم البناية، الطابق",
          maxLength: RECIPIENT_LIMITS.address,
        })}
        {text("landmark", "علامة مميزة", {
          placeholder: "مثلاً: مقابل المسجد",
          optional: true,
          maxLength: RECIPIENT_LIMITS.landmark,
        })}
      </div>

      {actions && <div className="border-t border-blush pt-4">{actions}</div>}
    </CheckoutSection>
  );
}