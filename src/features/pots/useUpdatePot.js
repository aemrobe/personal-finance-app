import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updatePot as updatePotApi } from "../../services/apiPots";
import { useCurrentUser } from "../authentication/useCurrentUser";
import { useDemo } from "../../context/DemoModeContext";

export function useUpdatePot() {
  const queryClient = useQueryClient();
  const { user } = useCurrentUser();

  const { isDemo } = useDemo();

  const { mutate: updatePot, isPending: isUpdatingPot } = useMutation({
    mutationFn: ({ updatedData, id }) =>
      updatePotApi({ updatedData, id, isDemo }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["pots", isDemo ? "demo" : (user?.id ?? "guest")],
      });
    },
  });

  return {
    updatePot,
    isUpdatingPot,
  };
}
