export type Transaction = {
  id: string;
  description: string;
  amount: number; // positive = income, negative = expense
  category: string;
  date: string; // ISO yyyy-mm-dd
  createdAt: number;
};

export const CATEGORIES = [
  "Salary",
  "Freelance",
  "Investment",
  "Food",
  "Transport",
  "Shopping",
  "Bills",
  "Entertainment",
  "Health",
  "Other",
] as const;

export type Category = (typeof CATEGORIES)[number];
