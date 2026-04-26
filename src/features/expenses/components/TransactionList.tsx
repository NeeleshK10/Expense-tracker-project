import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Trash2, Pencil, Inbox, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Transaction } from "@/features/expenses/types";
import { formatCurrency } from "@/features/expenses/utils";
import { format } from "date-fns";

type Props = {
  transactions: Transaction[];
  onDelete: (id: string) => void;
  onEdit: (tx: Transaction) => void;
};

export const TransactionList = ({ transactions, onDelete, onEdit }: Props) => {
  if (transactions.length === 0) {
    return (
      <Card className="flex flex-col items-center justify-center gap-3 border-dashed bg-muted/30 p-12 text-center shadow-soft">
        <div className="rounded-2xl bg-muted p-4">
          <Inbox className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold">No transactions yet</h3>
        <p className="max-w-sm text-sm text-muted-foreground">
          Start tracking your finances by adding your first transaction.
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-2">
      {transactions.map((t, i) => {
        const isIncome = t.amount >= 0;
        return (
          <Card
            key={t.id}
            className="flex items-center justify-between gap-3 p-4 shadow-soft transition-smooth hover:-translate-y-0.5 hover:shadow-card animate-slide-up"
            style={{ animationDelay: `${Math.min(i * 30, 300)}ms` }}
          >
            <div className="flex min-w-0 items-center gap-3">
              <div
                className={`rounded-xl p-2.5 ${
                  isIncome ? "bg-income-soft text-income" : "bg-expense-soft text-expense"
                }`}
              >
                {isIncome ? (
                  <ArrowUpRight className="h-5 w-5" />
                ) : (
                  <ArrowDownRight className="h-5 w-5" />
                )}
              </div>
              <div className="min-w-0">
                <p className="truncate font-medium">{t.description}</p>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <Badge variant="secondary" className="font-normal">
                    {t.category}
                  </Badge>
                  <span>{format(new Date(t.date), "MMM d, yyyy")}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`whitespace-nowrap font-semibold tabular-nums ${
                  isIncome ? "text-income" : "text-expense"
                }`}
              >
                {isIncome ? "+" : "−"}
                {formatCurrency(Math.abs(t.amount))}
              </span>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => onEdit(t)}
                className="h-8 w-8 text-muted-foreground hover:text-foreground"
              >
                <Pencil className="h-4 w-4" />
              </Button>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete transaction?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This will permanently remove "{t.description}". This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={() => onDelete(t.id)}
                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                    >
                      Delete
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </Card>
        );
      })}
    </div>
  );
};
