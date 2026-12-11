import { useQuery } from "@tanstack/react-query";
import { getPots } from "../../services/apiPots";
import { useCurrentUser } from "../authentication/useCurrentUser";
import { useDemo } from "../../context/DemoModeContext";

export function usePots() {
  const { user, isLoading: isLoadingUser } = useCurrentUser();

  const { isDemo } = useDemo();

  const { data, error, isLoading, refetch, isFetching } = useQuery({
    queryKey: ["pots", isDemo ? "demo" : (user?.id ?? "guest")],
    queryFn: () => getPots(isDemo),
    enabled: isDemo || (!isLoadingUser && Boolean(user?.id)),
  });

  return {
    data,
    error,
    isLoading: (!isDemo && isLoadingUser) || isLoading,
    refetch,
    isFetching,
  };
}
