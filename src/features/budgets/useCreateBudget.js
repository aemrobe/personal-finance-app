import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBudget as createBudgetApi } from "../../services/apiBudgets";
import { useDemo } from "../../context/DemoModeContext";
import { useCurrentUser } from "../authentication/useCurrentUser";

export function useCreateBudget() {
  const queryClient = useQueryClient();
  const { isDemo } = useDemo();
  const { user } = useCurrentUser();

  const { mutate: createBudget, isPending: isCreatingBudget } = useMutation({
    mutationFn: (newData) => createBudgetApi({ newData, isDemo }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["budgets", isDemo ? "demo" : (user?.id ?? "guest")],
      });
    },
  });

  return {
    createBudget,
    isCreatingBudget,
  };
}
