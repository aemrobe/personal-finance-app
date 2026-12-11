import { PAGE_SIZE } from "../utils/constants";
import { getDemoCollection } from "./demoStorage";
import supabase from "./supabase";

const isString = (value) => typeof value === "string";

const isNumber = (value) => typeof value === "number";

const isDateString = (value) =>
  typeof value === "string" && !isNaN(Date.parse(value));

export async function getTransactions({
  filter,
  sortBy,
  page,
  searchTerm,
  isDemo,
}) {
  if (isDemo) {
    const transactions = getDemoCollection("transactions");
    const categories = getDemoCollection("categories");

    let enrichedTransactions = transactions.map((transaction) => {
      const matchedCategory = categories.find(
        (category) => String(category.id) === String(transaction.category_id),
      );

      return {
        ...transaction,
        categories: {
          category: matchedCategory ? matchedCategory.category : null,
        },
      };
    });

    // FILTER
    if (
      filter &&
      filter.value !== undefined &&
      filter.value !== null &&
      filter.value !== ""
    ) {
      const normalizedFilter = String(filter.value).toLowerCase();

      const fields = filter.field.split(".");

      enrichedTransactions = enrichedTransactions.filter((transaction) => {
        const targetValue = fields.reduce((current, key) => {
          return current?.[key];
        }, transaction);

        if (targetValue === undefined || targetValue === null) return false;

        return String(targetValue).toLowerCase() === normalizedFilter;
      });
    }

    // SORTBY
    if (sortBy && sortBy.field && sortBy.direction) {
      const field = sortBy.field;
      const direction = sortBy.direction === "asc" ? 1 : -1;

      enrichedTransactions = [...enrichedTransactions].sort((a, b) => {
        const valA = a[field];
        const valB = b[field];

        if (valA == null && valB == null) return 0;
        if (valA == null) return 1;
        if (valB == null) return -1;

        if (field === "date" || (isDateString(valA) && isDateString(valB))) {
          return (new Date(valA) - new Date(valB)) * direction;
        }

        if (isNumber(valA) && isNumber(valB)) {
          return (valA - valB) * direction;
        }

        if (isString(valA) && isString(valB)) {
          return valA.localeCompare(valB) * direction;
        }

        return 0;
      });
    }

    //Search Term
    if (searchTerm && searchTerm.trim()) {
      const lowercaseSearchTerm = searchTerm.toLowerCase();

      // Number() changes string to NaN so the Number.isNaN check will be true so putting ! at the first will change it to false, so it removes strings exactly

      //putting searchTerm !== "" check helps to prevent empty string to pass the isNumber check because "" will be converted to 0
      const isNumber = searchTerm !== "" && !Number.isNaN(Number(searchTerm));

      enrichedTransactions = enrichedTransactions.filter((transaction) => {
        if (isNumber) {
          return (
            transaction.name?.includes(searchTerm) ||
            transaction.amount === Number(searchTerm)
          );
        } else {
          return transaction.name?.toLowerCase().includes(lowercaseSearchTerm);
        }
      });
    }

    // Count
    const count = enrichedTransactions.length;

    //page
    if (page) {
      // we don't substract 1 because the slice method excludes the last item when setting for the "to"
      const from = (page - 1) * PAGE_SIZE;

      const to = from + PAGE_SIZE;

      enrichedTransactions = enrichedTransactions.slice(from, to);
    }

    return { data: enrichedTransactions, count };
  }

  let query = supabase
    .from("transactions")
    .select("*,categories!inner(category)", {
      count: "exact",
    });

  if (filter) query = query[filter.method || "eq"](filter.field, filter.value);

  if (sortBy) {
    query = query.order(sortBy.field, {
      ascending: sortBy.direction === "asc",
    });
  }

  if (searchTerm && searchTerm.trim() !== "") {
    const isNumber = !isNaN(searchTerm);

    if (isNumber) {
      query = query.or(`name.ilike.%${searchTerm}%,amount.eq.${searchTerm}`);
    } else {
      query = query.ilike("name", `%${searchTerm}%`);
    }
  }

  if (page) {
    const from = (page - 1) * PAGE_SIZE;
    const to = from + (PAGE_SIZE - 1);

    query = query.range(from, to);
  }

  const { data, error, count } = await query;

  if (error) {
    throw new Error(error.message);
  }

  return { data, count };
}

export async function getAllTransactions(isDemo) {
  if (isDemo) {
    const transactions = getDemoCollection("transactions") ?? [];
    const categories = getDemoCollection("categories");

    return transactions?.map((transaction) => {
      const matchedCategory = categories?.find(
        (category) => String(category.id) === String(transaction.category_id),
      );

      return {
        ...transaction,
        categories: {
          category: matchedCategory ? matchedCategory.category : null,
        },
      };
    });
  }

  const { data, error } = await supabase
    .from("transactions")
    .select("*,categories!inner(category)");

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
