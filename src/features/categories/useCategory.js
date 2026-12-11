import { useQuery } from "@tanstack/react-query";
import { getCategories } from "../../services/apiCategories";
import { useCurrentUser } from "../authentication/useCurrentUser";
import { useDemo } from "../../context/DemoModeContext";

export function useCategories() {
  const { user, isLoading: isLoadingUser } = useCurrentUser();
  const { isDemo } = useDemo();

  const { data, isLoading, error, isFetching, refetch } = useQuery({
    queryKey: ["categories", isDemo ? "demo" : (user?.id ?? "guest")],
    queryFn: () => getCategories(isDemo),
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
