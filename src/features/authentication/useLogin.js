import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login as loginApi } from "../../services/apiAuth";
import { useNavigate } from "react-router-dom";
import { useToast } from "../../context/ToastContext";
import { useDemo } from "../../context/DemoModeContext";

export function useLogin() {
  const navigate = useNavigate();
  const { onShowToastMessage } = useToast();

  const { onDemoMode } = useDemo();

  const queryClient = useQueryClient();

  const { mutate: login, isPending: isLoading } = useMutation({
    mutationFn: loginApi,
    onSuccess: (data) => {
      onDemoMode(false);
      queryClient.setQueryData(["user"], data.user);
      onShowToastMessage({
        text: `Welcome back, ${data.user.user_metadata.fullName}`,
      });

      navigate("/overview", { replace: true });
    },
    onError: () => {
      queryClient.removeQueries({ queryKey: ["user"] });
    },
  });

  return {
    login,
    isLoading,
  };
}
