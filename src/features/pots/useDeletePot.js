import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deletePot as deletePotApi } from "../../services/apiPots";
import { useToast } from "../../context/ToastContext";
import { useCurrentUser } from "../authentication/useCurrentUser";
import { useDemo } from "../../context/DemoModeContext";

export function useDeletePot() {
  const queryClient = useQueryClient();
  const { onShowToastMessage } = useToast();
  const { user } = useCurrentUser();

  const { isDemo } = useDemo();

  const { mutate: deletePot, isPending: isDeletingPot } = useMutation({
    mutationFn: (id) => deletePotApi({ id, isDemo }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["pots", isDemo ? "demo" : (user?.id ?? "guest")],
      });
      onShowToastMessage({
        text: `Pot successfully deleted`,
        focusHeaderOnClose: true,
      });
    },
    onError: (error) => {
      onShowToastMessage({
        text: `Failed to delete a pot: ${error.message}`,
      });
    },
  });

  return {
    deletePot,
    isDeletingPot,
  };
}
