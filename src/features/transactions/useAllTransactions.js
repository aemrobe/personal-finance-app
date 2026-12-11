import { useQuery } from "@tanstack/react-query";
import { getAllTransactions } from "../../services/apiTransactions";
import { useDemo } from "../../context/DemoModeContext";
import { useCurrentUser } from "../authentication/useCurrentUser";

export function useAllTransactions() {
  const { user, isLoading: isLoadingUser } = useCurrentUser();
  const { isDemo } = useDemo();

  const { data, isLoading, error, isFetching, refetch } = useQuery({
    queryKey: ["all-transactions", isDemo ? "demo" : (user?.id ?? "guest")],
    queryFn: () => getAllTransactions(isDemo),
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
