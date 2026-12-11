import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateBudget as updateBudgetApi } from "../../services/apiBudgets";
import { useDemo } from "../../context/DemoModeContext";
import { useCurrentUser } from "../authentication/useCurrentUser";

export function useUpdateBudget() {
  const queryClient = useQueryClient();
  const { isDemo } = useDemo();
  const { user } = useCurrentUser();

  const { mutate: updateBudget, isPending: isUpdatingBudget } = useMutation({
    mutationFn: ({ updatedData, id }) =>
      updateBudgetApi({ updatedData, id, isDemo }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["budgets", isDemo ? "demo" : (user?.id ?? "guest")],
      });
    },
  });

  return {
    updateBudget,
    isUpdatingBudget,
  };
}
