import { getDemoCollection } from "./demoStorage";
import supabase from "./supabase";

export async function getCategories(isDemo) {
  if (isDemo) {
    const categories = getDemoCollection("categories");

    const sortedCategories = [...categories].sort(
      (a, b) => Number(b.id) - Number(a.id),
    );

    return sortedCategories;
  }

  let { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("id", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
