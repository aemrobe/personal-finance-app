import {
  getDemoCollection,
  nextDemoId,
  setDemoCollection,
} from "./demoStorage";
import supabase from "./supabase";

export async function getPots(isDemo) {
  if (isDemo) {
    const pots = getDemoCollection("pots");

    const sortedPots = [...pots].sort((a, b) => Number(b.id) - Number(a.id)); // descending: newest to oldest, higher to lowest

    return sortedPots;
  }

  const { data, error } = await supabase
    .from("pots")
    .select("*")
    .order("id", { ascending: false });

  if (error) {
    throw Error(error.message);
  }

  return data;
}

export async function createPot({ newData, isDemo }) {
  if (isDemo) {
    const existingPots = getDemoCollection("pots");

    const newPotId = nextDemoId(existingPots);

    const newDemoPot = {
      ...newData,
      total: 0,
      id: newPotId,
    };

    const updatedPotsCollection = [...existingPots, newDemoPot];

    setDemoCollection("pots", updatedPotsCollection);

    return newDemoPot;
  }

  const { data, error } = await supabase
    .from("pots")
    .insert([newData])
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to create pot: ${error.message}`);
  }

  return data;
}

export async function updatePot({ updatedData, id, isDemo }) {
  if (isDemo) {
    const existingPots = getDemoCollection("pots");

    let updatedPot = null;

    const updatedPots = existingPots.map((pot) => {
      const selectedPot = String(pot.id) === String(id);

      if (selectedPot) {
        updatedPot = {
          ...pot,
          ...updatedData,
        };

        return updatedPot;
      }

      return pot;
    });

    setDemoCollection("pots", updatedPots);

    return updatedPot ? [updatedPot] : [];
  }

  const { data, error } = await supabase
    .from("pots")
    .update(updatedData)
    .eq("id", id)
    .select();

  if (error) throw new Error(`Failed to update pot: ${error.message}`);

  return data;
}

export async function deletePot({ id, isDemo }) {
  if (isDemo) {
    const existingPots = getDemoCollection("pots");

    const newPots = existingPots.filter((pot) => String(pot.id) !== String(id));

    setDemoCollection("pots", newPots);

    return;
  }

  const { error } = await supabase.from("pots").delete().eq("id", id);

  if (error) throw new Error(`Failed to delete pot: ${error.message}`);
}
