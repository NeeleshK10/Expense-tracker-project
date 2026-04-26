import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { formatCurrency } from "@/features/expenses/utils";

type Props = { balance: number; income: number; expense: number };

export const StatsCards = ({ balance, income, expense }: Props) => {
  const items = [
    {
      label: "Total Balance",
      value: balance,
      icon: Wallet,
      gradient: "gradient-balance",
      glow: "shadow-glow",
    },
    {
      label: "Total Income",
      value: income,
      icon: TrendingUp,
      gradient: "gradient-income",
      glow: "",
    },
    {
      label: "Total Expense",
      value: expense,
      icon: TrendingDown,
      gradient: "gradient-expense",
      glow: "",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map((item, i) => {
        const Icon = item.icon;
        return (
          <Card
            key={item.label}
            className={`relative overflow-hidden border-0 p-6 text-white shadow-card transition-smooth hover:-translate-y-1 hover:shadow-glow ${item.gradient} ${item.glow} animate-slide-up`}
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium opacity-90">{item.label}</p>
                <p className="mt-2 text-3xl font-bold tracking-tight">
                  {formatCurrency(item.value)}
                </p>
              </div>
              <div className="rounded-2xl bg-white/20 p-3 backdrop-blur-sm">
                <Icon className="h-6 w-6" />
              </div>
            </div>
            <div className="absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-white/10" />
          </Card>
        );
      })}
    </div>
  );
};
