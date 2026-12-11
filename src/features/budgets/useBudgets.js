import { useQuery } from "@tanstack/react-query";
import { getBudgets } from "../../services/apiBudgets";
import { useCurrentUser } from "../authentication/useCurrentUser";
import { useDemo } from "../../context/DemoModeContext";

export function useBudgets() {
  const { user, isLoading: isLoadingUser } = useCurrentUser();
  const { isDemo } = useDemo();

  const { data, isLoading, error, isFetching, refetch } = useQuery({
    queryKey: ["budgets", isDemo ? "demo" : (user?.id ?? "guest")],
    queryFn: () => getBudgets(isDemo),
    enabled: isDemo || (!isLoadingUser && Boolean(user?.id)),
  });

  return {
    data,
    isLoading: (!isDemo && isLoadingUser) || isLoading,
    error,
    isFetching,
    refetch,
  };
}
