import { getDemoCollection, setDemoCollection } from "./demoStorage";
import supabase from "./supabase";

export async function updateBalance({ updatedData, id, isDemo }) {
  if (isDemo) {
    const existingBalance = getDemoCollection("balance");

    let updatedBalance = null;

    const nextBalance = existingBalance.map((bal) => {
      const selectedBalance = String(bal.id) === String(id);

      if (selectedBalance) {
        updatedBalance = {
          ...bal,
          ...updatedData,
        };

        return updatedBalance;
      }

      return bal;
    });

    setDemoCollection("balance", nextBalance);

    return updatedBalance ? [updatedBalance] : [];
  }

  const { data, error } = await supabase
    .from("balance")
    .update(updatedData)
    .eq("id", id)
    .select();

  if (error) throw new Error(`Error updating a balance ${error.message}`);

  return data;
}

export async function getBalance(isDemo) {
  if (isDemo) {
    const balance = getDemoCollection("balance");

    return [...balance];
  }

  let { data, error } = await supabase.from("balance").select("*");

  if (error) {
    throw new Error(`${error.message}`);
  }

  return data;
}
