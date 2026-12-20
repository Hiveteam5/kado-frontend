import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { updateRecipient } from "@/services/checkout";
import type { Recipient, UpdateRecipientInput } from "@/types/checkout";

interface UpdateRecipientVars {
  id: number;
  changes: UpdateRecipientInput;
}

/** بيعدّل مستلم محفوظ وبيبدّله بالقائمة (فرسوم التوصيل بالملخّص بتتحدّث لو تغيّرت المنطقة) */
export function useUpdateRecipient() {
  const { token } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, changes }: UpdateRecipientVars) => {
      if (!token) throw new Error("لازم تسجّلي دخول");
      return updateRecipient(id, changes, token);
    },
    onSuccess: (updated) =>
      queryClient.setQueryData<Recipient[]>(["recipients"], (old) =>
        old?.map((r) => (r.id === updated.id ? updated : r)),
      ),
  });
}