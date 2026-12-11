import { useQuery } from "@tanstack/react-query";
import { getBalance } from "../../services/apiBalance";
import { useCurrentUser } from "../authentication/useCurrentUser";
import { EMPTY_BALANCE } from "../../utils/constants";
import { useDemo } from "../../context/DemoModeContext";

export function useBalance() {
  const { user } = useCurrentUser();

  const { isDemo } = useDemo();

  const { data, isLoading, error, isFetching, refetch } = useQuery({
    queryKey: ["balance", isDemo ? "demo" : (user?.id ?? "guest")],
    queryFn: () => getBalance(isDemo),
  });

  return {
    isLoading,
    balance: data?.[0] ?? EMPTY_BALANCE,
    error,
    isFetching,
    refetch,
  };
}
