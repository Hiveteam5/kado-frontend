import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { createRecipient } from "@/services/checkout";
import type { NewRecipientInput } from "@/types/checkout";

/** بيحفظ مستلم جديد وبيحدّث قائمة المستلمين */
export function useCreateRecipient() {
  const { token } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: NewRecipientInput) => {
      if (!token) throw new Error("لازم تسجّلي دخول");
      return createRecipient(input, token);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["recipients"] }),
  });
}