import {
  getDemoCollection,
  nextDemoId,
  setDemoCollection,
} from "./demoStorage";
import supabase from "./supabase";

export async function getBudgets(isDemo) {
  if (isDemo) {
    const budgets = getDemoCollection("budgets");
    const categories = getDemoCollection("categories");

    const enrichedBudgets = budgets.map((budget) => {
      const matchedCategory = categories.find(
        (category) => String(category.id) === String(budget.category_id),
      );

      return {
        ...budget,

        categories: matchedCategory
          ? {
              category: matchedCategory.category,
            }
          : null,
      };
    });

    const sortedBudgets = enrichedBudgets.sort((a, b) => b.id - a.id);

    return sortedBudgets;
  }

  let { data, error } = await supabase
    .from("budgets")
    .select("*,categories(category)")
    .order("id", { ascending: false });

  if (error) {
    throw new Error(`${error.message}`);
  }

  return data;
}

export async function createBudget({ newData, isDemo }) {
  if (isDemo) {
    const existingBudgets = getDemoCollection("budgets");

    const nextBudgetId = nextDemoId(existingBudgets);

    const newBudget = {
      ...newData,
      id: nextBudgetId,
    };

    const updatedBudgetsCollection = [...existingBudgets, newBudget];

    setDemoCollection("budgets", updatedBudgetsCollection);

    return [newBudget];
  }

  const { data, error } = await supabase
    .from("budgets")
    .insert([newData])
    .select();

  if (error) {
    throw new Error(`Failed to create a budget: ${error.message}`);
  }

  return data;
}

export async function updateBudget({ updatedData, id, isDemo }) {
  if (isDemo) {
    const existingBudgets = getDemoCollection("budgets");

    let updatedBudget = null;

    const nextBudgets = existingBudgets.map((budget) => {
      const selectedBudget = String(budget.id) === String(id);

      if (selectedBudget) {
        updatedBudget = {
          ...budget,
          ...updatedData,
        };

        return updatedBudget;
      }

      return budget;
    });

    setDemoCollection("budgets", nextBudgets);

    return updatedBudget ? [updatedBudget] : [];
  }

  const { data, error } = await supabase
    .from("budgets")
    .update(updatedData)
    .eq("id", id)
    .select();

  if (error) {
    throw new Error(`Failed to update a budget: ${error.message}`);
  }

  return data;
}

export async function deleteBudget({ id, isDemo }) {
  if (isDemo) {
    const existingBudgets = getDemoCollection("budgets");

    const nextBudgets = existingBudgets.filter(
      (budget) => String(budget.id) !== String(id),
    );

    setDemoCollection("budgets", nextBudgets);

    return;
  }

  const { error } = await supabase.from("budgets").delete().eq("id", id);

  if (error) {
    throw new Error(`Failed to delete a budget: ${error.message}`);
  }
}
