import { useMemo } from "react";
import { Card } from "@/components/ui/card";
import { Transaction } from "@/features/expenses/types";
import { formatCurrency } from "@/features/expenses/utils";
import { Calendar } from "lucide-react";

type Props = { transactions: Transaction[] };

export const MonthlySummary = ({ transactions }: Props) => {
  const months = useMemo(() => {
    const map = new Map<string, { income: number; expense: number }>();
    for (const t of transactions) {
      const key = t.date.slice(0, 7); // yyyy-mm
      const cur = map.get(key) || { income: 0, expense: 0 };
      if (t.amount >= 0) cur.income += t.amount;
      else cur.expense += Math.abs(t.amount);
      map.set(key, cur);
    }
    return Array.from(map.entries())
      .sort((a, b) => b[0].localeCompare(a[0]))
      .slice(0, 6);
  }, [transactions]);

  if (months.length === 0) return null;

  return (
    <Card className="p-6 shadow-soft">
      <div className="mb-4 flex items-center gap-2">
        <Calendar className="h-4 w-4 text-muted-foreground" />
        <h3 className="font-semibold">Monthly Summary</h3>
      </div>
      <div className="space-y-3">
        {months.map(([key, v]) => {
          const date = new Date(key + "-01");
          const label = date.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          });
          const balance = v.income - v.expense;
          return (
            <div
              key={key}
              className="flex items-center justify-between rounded-xl bg-muted/40 p-3 transition-smooth hover:bg-muted/70"
            >
              <span className="text-sm font-medium">{label}</span>
              <div className="flex items-center gap-4 text-sm tabular-nums">
                <span className="text-income">+{formatCurrency(v.income)}</span>
                <span className="text-expense">−{formatCurrency(v.expense)}</span>
                <span
                  className={`font-semibold ${
                    balance >= 0 ? "text-balance" : "text-expense"
                  }`}
                >
                  {formatCurrency(balance)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};
