import type { SubmitPaymentInput } from "@/types/payment";

export const TRANSACTION_REF_MAX = 100; // حد الـ API

const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";
const SENDER_PHONE_PATTERN = /^\+\d{8,15}$/;

/** 0020100… أو +٢٠١٠٠… ← +20100… (بدون تخمين دولة) */
export function normalizeSenderPhone(raw: string): string {
  const digits = raw
    .replace(/[٠-٩]/g, (d) => String(ARABIC_DIGITS.indexOf(d)))
    .replace(/[\s\-()]/g, "");

  return digits.startsWith("00") ? `+${digits.slice(2)}` : digits;
}

export const isValidSenderPhone = (raw: string): boolean =>
  SENDER_PHONE_PATTERN.test(normalizeSenderPhone(raw));

/* ---------- فورم إثبات الدفع ---------- */

export interface ProofFormValues {
  file: File | null;
  senderPhone: string;
  transactionRef: string;
}

export type ProofFormErrors = Partial<Record<keyof ProofFormValues, string>>;

export const EMPTY_PROOF_FORM: ProofFormValues = {
  file: null,
  senderPhone: "",
  transactionRef: "",
};

export function validateProofForm(values: ProofFormValues): ProofFormErrors {
  const errors: ProofFormErrors = {};

  if (!values.file) errors.file = "ارفعي صورة التحويل";

  if (!values.senderPhone.trim()) {
    errors.senderPhone = "رقم الجوال مطلوب";
  } else if (!isValidSenderPhone(values.senderPhone)) {
    errors.senderPhone = "اكتبي الرقم مع رمز الدولة، مثلاً +201001234567";
  }

  if (values.transactionRef.trim().length > TRANSACTION_REF_MAX) {
    errors.transactionRef = `الحد الأقصى ${TRANSACTION_REF_MAX} حرف`;
  }

  return errors;
}

/** null لو ما في صورة */
export function toSubmitPaymentInput(
  values: ProofFormValues,
): SubmitPaymentInput | null {
  if (!values.file) return null;

  const transactionRef = values.transactionRef.trim();

  return {
    proof: values.file,
    senderPhone: normalizeSenderPhone(values.senderPhone),
    ...(transactionRef ? { transactionRef } : {}),
  };
}