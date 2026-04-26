import { Transaction } from "./types";

const KEY = "expense-tracker:transactions";

export const loadTransactions = (): Transaction[] => {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as Transaction[];
  } catch {
    return [];
  }
};

export const saveTransactions = (tx: Transaction[]) => {
  localStorage.setItem(KEY, JSON.stringify(tx));
};

const THEME_KEY = "expense-tracker:theme";
export const loadTheme = (): "light" | "dark" => {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};
export const saveTheme = (t: "light" | "dark") => localStorage.setItem(THEME_KEY, t);
