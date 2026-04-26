import { useMemo } from "react";
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Pie, Bar } from "react-chartjs-2";
import { Card } from "@/components/ui/card";
import { Transaction } from "@/features/expenses/types";
import { PieChart as PieIcon, BarChart3 } from "lucide-react";

ChartJS.register(ArcElement, CategoryScale, LinearScale, BarElement, Tooltip, Legend);

type Props = { transactions: Transaction[] };

const cssVar = (name: string) =>
  `hsl(${getComputedStyle(document.documentElement).getPropertyValue(name).trim()})`;

export const Charts = ({ transactions }: Props) => {
  const { pieData, barData, hasData } = useMemo(() => {
    let income = 0;
    let expense = 0;
    const byCategory: Record<string, number> = {};

    for (const t of transactions) {
      if (t.amount >= 0) income += t.amount;
      else {
        expense += Math.abs(t.amount);
        byCategory[t.category] = (byCategory[t.category] || 0) + Math.abs(t.amount);
      }
    }

    const incomeColor = cssVar("--income");
    const expenseColor = cssVar("--expense");
    const balanceColor = cssVar("--balance");

    return {
      hasData: transactions.length > 0,
      pieData: {
        labels: ["Income", "Expense"],
        datasets: [
          {
            data: [income, expense],
            backgroundColor: [incomeColor, expenseColor],
            borderWidth: 0,
            hoverOffset: 8,
          },
        ],
      },
      barData: {
        labels: Object.keys(byCategory),
        datasets: [
          {
            label: "Spending",
            data: Object.values(byCategory),
            backgroundColor: balanceColor,
            borderRadius: 8,
          },
        ],
      },
    };
  }, [transactions]);

  const textColor = typeof window !== "undefined" ? cssVar("--muted-foreground") : "#888";

  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: textColor, font: { size: 12 } },
      },
    },
  };

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="p-6 shadow-soft transition-smooth hover:shadow-card">
        <div className="mb-4 flex items-center gap-2">
          <PieIcon className="h-4 w-4 text-muted-foreground" />
          <h3 className="font-semibold">Income vs Expense</h3>
        </div>
        <div className="h-64">
          {hasData ? (
            <Pie data={pieData} options={commonOptions} />
          ) : (
            <EmptyChart />
          )}
        </div>
      </Card>
      <Card className="p-6 shadow-soft transition-smooth hover:shadow-card">
        <div className="mb-4 flex items-center gap-2">
          <BarChart3 className="h-4 w-4 text-muted-foreground" />
          <h3 className="font-semibold">Spending by Category</h3>
        </div>
        <div className="h-64">
          {hasData && barData.labels.length > 0 ? (
            <Bar
              data={barData}
              options={{
                ...commonOptions,
                plugins: { legend: { display: false } },
                scales: {
                  x: { ticks: { color: textColor }, grid: { display: false } },
                  y: {
                    ticks: { color: textColor },
                    grid: { color: "hsl(var(--border))" },
                  },
                },
              }}
            />
          ) : (
            <EmptyChart />
          )}
        </div>
      </Card>
    </div>
  );
};

const EmptyChart = () => (
  <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
    No data to display
  </div>
);
