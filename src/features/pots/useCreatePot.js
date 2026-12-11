import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPot as createPotApi } from "../../services/apiPots";
import { useCurrentUser } from "../authentication/useCurrentUser";
import { useDemo } from "../../context/DemoModeContext";

export function useCreatePot() {
  const queryClient = useQueryClient();
  const { user } = useCurrentUser();

  const { isDemo } = useDemo();

  const { mutate: createPot, isPending: isCreatingPot } = useMutation({
    mutationFn: (newData) => createPotApi({ newData, isDemo }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["pots", isDemo ? "demo" : (user?.id ?? "guest")],
      });
    },
  });

  return {
    createPot,
    isCreatingPot,
  };
}
