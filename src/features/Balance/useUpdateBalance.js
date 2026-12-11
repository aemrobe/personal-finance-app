import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateBalance as updateBalanceApi } from "../../services/apiBalance";
import { useToast } from "../../context/ToastContext";
import { useDemo } from "../../context/DemoModeContext";
import { useCurrentUser } from "../authentication/useCurrentUser";

export function useUpdateBalance() {
  const queryClient = useQueryClient();
  const { onShowToastMessage } = useToast();
  const { user } = useCurrentUser();

  const { isDemo } = useDemo();

  const { mutate: updateBalance, isPending: isUpdatingBalance } = useMutation({
    mutationFn: ({ updatedData, id }) =>
      updateBalanceApi({ updatedData, id, isDemo }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["balance", isDemo ? "demo" : (user?.id ?? "guest")],
      });
    },
    onError: (error) => {
      onShowToastMessage({
        text: `Failed to update a balance: ${error.message}`,
      });
    },
  });

  return {
    updateBalance,
    isUpdatingBalance,
  };
}
