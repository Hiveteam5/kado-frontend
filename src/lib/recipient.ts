import type {
  NewRecipientInput,
  Recipient,
  UpdateRecipientInput,
} from "@/types/checkout";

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
const LOCAL_PREFIX = "+970";

/** 0599123456 / 599123456 / 00970599123456 / +970599123456 كلها بتصير +970599123456 */
export function normalizePhone(raw: string): string {
  const digits = raw
    .replace(/[٠-٩]/g, (d) => String(ARABIC_DIGITS.indexOf(d)))
    .replace(/[\s\-()]/g, "");

  if (digits.startsWith("+")) return digits;
  if (digits.startsWith("00")) return `+${digits.slice(2)}`;
  if (digits.startsWith("0")) return `${LOCAL_PREFIX}${digits.slice(1)}`;
  return `${LOCAL_PREFIX}${digits}`;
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

/** +970599123456 → 0599123456 (الشكل اللي بيكتبه الزبون) */
function toLocalPhone(phone: string): string {
  return phone.startsWith(LOCAL_PREFIX)
    ? `0${phone.slice(LOCAL_PREFIX.length)}`
    : phone;
}

/** مستلم محفوظ → قيم الفورم (لتعديله) */
export function recipientToFormValues(
  recipient: Recipient,
): RecipientFormValues {
  return {
    name: recipient.name,
    relation: recipient.relation ?? "",
    phone: toLocalPhone(recipient.phone),
    areaId: String(recipient.area.id),
    address: recipient.address,
    landmark: recipient.landmark ?? "",
  };
}

/**
 * جسم PATCH: بس الحقول اللي تغيّرت عن المحفوظ.
 * علامة مميزة وصلة القرابة لما بتنفضّى بتنبعت null (هيك الـ API بيمسحها).
 * بيرجّع null إذا ما تغيّر شي (الـ API بيرفض جسم فاضي).
 */
export function toUpdateRecipientInput(
  values: RecipientFormValues,
  original: Recipient,
): UpdateRecipientInput | null {
  const next = toNewRecipientInput(values);
  const changes: UpdateRecipientInput = {};

  if (next.name !== original.name) changes.name = next.name;
  if (next.phone !== original.phone) changes.phone = next.phone;
  if (next.area_id !== original.area.id) changes.area_id = next.area_id;
  if (next.address !== original.address) changes.address = next.address;
  if ((next.landmark ?? null) !== (original.landmark ?? null)) {
    changes.landmark = next.landmark ?? null;
  }
  if ((next.relation ?? null) !== (original.relation ?? null)) {
    changes.relation = next.relation ?? null;
  }

  return Object.keys(changes).length > 0 ? changes : null;
}