import { useCallback, useMemo, useState } from "react";
import {
  EMPTY_RECIPIENT_FORM,
  validateRecipientForm,
  type RecipientFormErrors,
  type RecipientFormValues,
} from "@/lib/recipient";

type FormField = keyof RecipientFormValues;

const ALL_FIELDS = Object.keys(EMPTY_RECIPIENT_FORM) as FormField[];

/**
 * حالة فورم المستلم: القيم، والحقول اللي انلمست، والأخطاء.
 * الأخطاء بتنحسب من القيم، وبتنعرض بس للحقول اللي انلمست.
 */
export function useRecipientForm() {
  const [values, setValues] = useState<RecipientFormValues>(EMPTY_RECIPIENT_FORM);
  const [touched, setTouched] = useState<ReadonlySet<FormField>>(new Set());

  const errors = useMemo(() => validateRecipientForm(values), [values]);
  const isValid = Object.keys(errors).length === 0;

  const visibleErrors = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(errors).filter(([field]) =>
          touched.has(field as FormField),
        ),
      ) as RecipientFormErrors,
    [errors, touched],
  );

  const setField = useCallback(
    (field: FormField, value: string) =>
      setValues((prev) => ({ ...prev, [field]: value })),
    [],
  );

  const touch = useCallback(
    (field: FormField) => setTouched((prev) => new Set(prev).add(field)),
    [],
  );

  const touchAll = useCallback(() => setTouched(new Set(ALL_FIELDS)), []);

  const reset = useCallback(
    (next: RecipientFormValues = EMPTY_RECIPIENT_FORM) => {
      setValues(next);
      setTouched(new Set());
    },
    [],
  );

  return { values, visibleErrors, isValid, setField, touch, touchAll, reset };
}