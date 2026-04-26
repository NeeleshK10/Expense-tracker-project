import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Wallet, Download } from "lucide-react";
import { useTheme } from "@/features/expenses/useTheme";
import { useTransactions } from "@/features/expenses/useTransactions";
import { StatsCards } from "@/features/expenses/components/StatsCards";
import { TransactionForm } from "@/features/expenses/components/TransactionForm";
import { TransactionList } from "@/features/expenses/components/TransactionList";
import { FiltersBar, Filters } from "@/features/expenses/components/FiltersBar";
import { Charts } from "@/features/expenses/components/Charts";
import { MonthlySummary } from "@/features/expenses/components/MonthlySummary";
import { exportToCSV } from "@/features/expenses/utils";
import { Transaction } from "@/features/expenses/types";
import { toast } from "sonner";

const Index = () => {
  const { theme, toggle } = useTheme();
  const { transactions, addTransaction, updateTransaction, deleteTransaction, totals } =
    useTransactions();

  const [editing, setEditing] = useState<Transaction | null>(null);
  const [filters, setFilters] = useState<Filters>({
    search: "",
    category: "all",
    from: "",
    to: "",
  });

  const filtered = useMemo(() => {
    return transactions.filter((t) => {
      if (filters.search && !t.description.toLowerCase().includes(filters.search.toLowerCase()))
        return false;
      if (filters.category !== "all" && t.category !== filters.category) return false;
      if (filters.from && t.date < filters.from) return false;
      if (filters.to && t.date > filters.to) return false;
      return true;
    });
  }, [transactions, filters]);

  const handleSubmit = (tx: Omit<Transaction, "id" | "createdAt">) => {
    if (editing) {
      updateTransaction(editing.id, tx);
      setEditing(null);
    } else {
      addTransaction(tx);
    }
  };

  const handleExport = () => {
    if (transactions.length === 0) {
      toast.error("No transactions to export");
      return;
    }
    exportToCSV(transactions);
    toast.success("Exported to CSV");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="rounded-xl gradient-balance p-2 text-white shadow-glow">
              <Wallet className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold leading-none">Expense Tracker</h1>
              <p className="text-xs text-muted-foreground">Manage your finances</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleExport} className="gap-2">
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">Export CSV</span>
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={toggle}
              aria-label="Toggle theme"
              className="transition-smooth"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </header>

      <main className="container py-8 animate-fade-in">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
            <p className="mt-1 text-muted-foreground">
              Track income, expenses and visualize where your money goes.
            </p>
          </div>
          <TransactionForm
            onSubmit={handleSubmit}
            editing={editing}
            onClose={() => setEditing(null)}
          />
        </div>

        <div className="space-y-6">
          <StatsCards
            balance={totals.balance}
            income={totals.income}
            expense={totals.expense}
          />

          <Charts transactions={transactions} />

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              <FiltersBar filters={filters} onChange={setFilters} />
              <div>
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                  Transactions ({filtered.length})
                </h3>
                <TransactionList
                  transactions={filtered}
                  onDelete={deleteTransaction}
                  onEdit={setEditing}
                />
              </div>
            </div>
            <div>
              <MonthlySummary transactions={transactions} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
