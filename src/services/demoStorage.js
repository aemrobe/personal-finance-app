import { categories } from "../data/data-categories";
import { transactions } from "../data/data-transactions";
import { budgets } from "../data/data-budgets";
import { pots } from "../data/data-pots";
import { balance } from "../data/data-balance";

// ### Constant ###
export const DEMO_KEY = "demo_finance_state";

const VALID_COLLECTION = new Set([
  "categories",
  "transactions",
  "budgets",
  "pots",
  "balance",
]);

const writeJson = function (state) {
  window.localStorage.setItem(DEMO_KEY, JSON.stringify(state));
};

const readJson = function () {
  const raw = window.localStorage.getItem(DEMO_KEY);

  return raw ? JSON.parse(raw) : null;
};

// This function gets the data from where it is stored and build the initial data that is gonna be stored isnide the localstorage and return it.
function buildSeededState() {
  const categoriesToInsert = categories.map((cat, index) => {
    return {
      ...cat,
      id: cat.id ?? index + 1,
    };
  });

  const transactionsToInsert = transactions.map((transaction, index) => {
    const catMatch = categoriesToInsert.find(
      (cat) => cat.category === transaction.category,
    );

    return {
      ...transaction,
      id: transaction.id ?? index + 1,
      category_id: catMatch ? catMatch.id : null,
    };
  });

  const budgetsToInsert = budgets.map((budget, index) => {
    const catMatch = categoriesToInsert.find(
      (cat) => cat.category === budget.category,
    );

    return {
      ...budget,
      id: budget.id ?? index + 1,
      category_id: catMatch ? catMatch.id : null,
    };
  });

  const potsToInsert = pots.map((pot, index) => {
    return {
      ...pot,
      id: pot.id ?? index + 1,
    };
  });

  const balanceToInsert = balance.map((bal, index) => {
    return {
      ...bal,
      id: bal.id ?? index + 1,
    };
  });

  const intialState = {
    categories: categoriesToInsert,
    transactions: transactionsToInsert,
    budgets: budgetsToInsert,
    pots: potsToInsert,
    balance: balanceToInsert,
  };

  writeJson(intialState);

  return intialState;
}

// It reads the data that is stored under the key, and if there is existing data, it is gonna return it otherwise it calls the buildSeededState function to store the initial state.
function ensureDemoSeeded() {
  const existing = readJson(DEMO_KEY);

  if (existing && typeof existing === "object") return existing;

  return buildSeededState();
}

// This function returns the data under the collectionName that we provided for it, and if it doesn't exsist it is gonna build the initialState and provide the data for that collectionName.
export function getDemoCollection(collectionName) {
  if (!VALID_COLLECTION.has(collectionName))
    throw new Error(`Unknown demo collection: ${collectionName}`);

  const state = ensureDemoSeeded();

  return state[collectionName] ?? [];
}

//This function changes the data under the collection name that is passed to it, and it ensure there is a data that is stored first and build initial state if there isn't.
export function setDemoCollection(collectionName, items) {
  if (!VALID_COLLECTION.has(collectionName))
    throw new Error(`Unknown demo collection: ${collectionName}`);

  const state = ensureDemoSeeded();

  writeJson({
    ...state,
    [collectionName]: items,
  }); // change the data for that specific collectionName
}

// This function gets takes the items that you have passed to it and created an id that is bigger than by the maximum id that is stored inside the items.
export function nextDemoId(items) {
  if (Array.isArray(items) && items.length === 0) return 1;

  const maxId = items
    .map((item) => Number(item.id))
    .filter((id) => Number.isFinite(id))
    .reduce((acc, cur) => (cur > acc ? cur : acc), 0); // acc => is 0, cur => first element in array

  return maxId + 1;
}

// This is gonna reset the existing data in the localstorage and provide you the intial state to start you with
export function resetDemoData() {
  window.localStorage.removeItem(DEMO_KEY);
  return buildSeededState();
}
