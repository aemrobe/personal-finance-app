import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteBudget as deleteBudgetApi } from "../../services/apiBudgets";
import { useToast } from "../../context/ToastContext";
import { useDemo } from "../../context/DemoModeContext";
import { useCurrentUser } from "../authentication/useCurrentUser";

export function useDeleteBudget() {
  const { onShowToastMessage } = useToast();
  const queryClient = useQueryClient();
  const { isDemo } = useDemo();
  const { user } = useCurrentUser();

  const { mutate: deleteBudget, isPending: isDeletingBudget } = useMutation({
    mutationFn: (id) => deleteBudgetApi({ id, isDemo }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["budgets", isDemo ? "demo" : (user?.id ?? "guest")],
      });

      onShowToastMessage({
        text: `Budget successfully deleted`,
        focusHeaderOnClose: true,
      });
    },
    onError: (error) => {
      onShowToastMessage({
        text: `Failed to delete a budget: ${error.message}`,
      });
    },
  });

  return {
    deleteBudget,
    isDeletingBudget,
  };
}
