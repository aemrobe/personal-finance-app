import {
  keepPreviousData,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { getTransactions } from "../../services/apiTransactions";
import { useCurrentUser } from "../authentication/useCurrentUser";
import { useSearchParams } from "react-router-dom";
import { PAGE_SIZE } from "../../utils/constants";
import { useDemo } from "../../context/DemoModeContext";
import { useEffect, useMemo } from "react";

export function useTransactions() {
  const { user, isLoading: isLoadingUser } = useCurrentUser();
  const queryClient = useQueryClient();

  const [searchParams] = useSearchParams();

  //FILTER
  const filterValue = searchParams.get("category");

  const filter = useMemo(
    () =>
      !filterValue || filterValue === "All Transactions"
        ? null
        : {
            field: "categories.category",
            value: filterValue,
          },
    [filterValue],
  );

  //SEARCH TERM
  const searchTerm = searchParams.get("search");

  //SORTBY
  const sortByValue = searchParams.get("sortBy") || "date-desc";

  const [field, direction] = sortByValue.split("-");

  const sortBy = useMemo(
    () => ({
      field,
      direction,
    }),
    [direction, field],
  );

  //PAGE
  const pageNumber = searchParams.get("page");
  const parsedPage = Number(pageNumber);

  const page =
    pageNumber !== null && Number.isInteger(parsedPage) && parsedPage >= 1
      ? parsedPage
      : 1;

  // Demo mode
  const { isDemo } = useDemo();

  const scopeKey = isDemo ? "demo" : (user?.id ?? "guest");

  const {
    data: { data, count } = {},
    isLoading,
    error,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ["transactions", scopeKey, filter, sortBy, page, searchTerm],
    queryFn: () =>
      getTransactions({ filter, sortBy, page, searchTerm, isDemo }),
    placeholderData: keepPreviousData,
    enabled: isDemo || (!isLoadingUser && Boolean(user?.id)),
  });

  const pageCount = count ? Math.ceil(count / PAGE_SIZE) : 0;

  useEffect(() => {
    const canFetch = isDemo || (!isLoadingUser && Boolean(user?.id));

    if (canFetch && page < pageCount) {
      queryClient.prefetchQuery({
        queryKey: [
          "transactions",
          scopeKey,
          filter,
          sortBy,
          page + 1,
          searchTerm,
        ],
        queryFn: () =>
          getTransactions({
            filter,
            sortBy,
            isDemo,
            searchTerm,
            page: page + 1,
          }),
      });
    }

    if (canFetch && page > 1) {
      queryClient.prefetchQuery({
        queryKey: [
          "transactions",
          scopeKey,
          filter,
          sortBy,
          page - 1,
          searchTerm,
        ],
        queryFn: () =>
          getTransactions({
            filter,
            sortBy,
            isDemo,
            searchTerm,
            page: page - 1,
          }),
      });
    }
  }, [
    filter,
    isDemo,
    isLoadingUser,
    page,
    pageCount,
    queryClient,
    scopeKey,
    searchTerm,
    sortBy,
    user?.id,
  ]);

  return {
    data,
    isLoading: (!isDemo && isLoadingUser) || isLoading,
    error,
    isFetching,
    refetch,
    count,
  };
}
