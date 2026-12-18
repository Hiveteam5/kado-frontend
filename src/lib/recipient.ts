import type { NewRecipientInput } from "@/types/checkout";

export interface RecipientFormValues {
  name: string;
  relation: string;
  phone: string;
  areaId: string; // قيمة الـ select (نص)
  address: string;
  landmark: string;
}

export type RecipientFormErrors = Partial<
  Record<keyof RecipientFormValues, string>
>;

export const EMPTY_RECIPIENT_FORM: RecipientFormValues = {
  name: "",
  relation: "",
  phone: "",
  areaId: "",
  address: "",
  landmark: "",
};

// حدود الـ API
export const RECIPIENT_LIMITS = {
  name: 100,
  relation: 50,
  address: 500,
  landmark: 255,
} as const;

const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";
const PHONE_PATTERN = /^\+\d{8,15}$/;

/** 0599123456 / 599123456 / 00970599123456 / +970599123456 كلها بتصير +970599123456 */
export function normalizePhone(raw: string): string {
  const digits = raw
    .replace(/[٠-٩]/g, (d) => String(ARABIC_DIGITS.indexOf(d)))
    .replace(/[\s\-()]/g, "");

  if (digits.startsWith("+")) return digits;
  if (digits.startsWith("00")) return `+${digits.slice(2)}`;
  if (digits.startsWith("0")) return `+970${digits.slice(1)}`;
  return `+970${digits}`;
}

export function validateRecipientForm(
  values: RecipientFormValues,
): RecipientFormErrors {
  const errors: RecipientFormErrors = {};

  if (!values.name.trim()) errors.name = "اكتب اسم المستلم";
  if (!PHONE_PATTERN.test(normalizePhone(values.phone))) {
    errors.phone = "اكتب رقم جوال صحيح، مثل 0599123456";
  }
  if (!values.areaId) errors.areaId = "اختار المنطقة";
  if (!values.address.trim()) errors.address = "اكتب الشارع والبناية";

  return errors;
}

export function toNewRecipientInput(
  values: RecipientFormValues,
): NewRecipientInput {
  const landmark = values.landmark.trim();
  const relation = values.relation.trim();

  return {
    name: values.name.trim(),
    phone: normalizePhone(values.phone),
    area_id: Number(values.areaId),
    address: values.address.trim(),
    ...(landmark && { landmark }),
    ...(relation && { relation }),
  };
}