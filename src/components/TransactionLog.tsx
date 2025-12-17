import { useState } from "react";
import { ChevronDown, ChevronRight, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface Transaction {
  id: string;
  timestamp: string;
  type: string;
  status: "success" | "pending" | "error";
  data: Record<string, any>;
}

interface TransactionLogProps {
  transactions: Transaction[];
}

export default function TransactionLog({ transactions }: TransactionLogProps) {
  const [expandedTx, setExpandedTx] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedTx(expandedTx === id ? null : id);
  };

  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-lg bg-primary/10 p-2">
          <Clock className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-bold">Transaction Log</h2>
          <p className="text-xs text-muted-foreground">Real-time SDK activity</p>
        </div>
      </div>

      <div className="space-y-2 max-h-[400px] overflow-y-auto">
        {transactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Clock className="mb-3 h-12 w-12 text-muted-foreground/30" />
            <p className="text-sm text-muted-foreground">No transactions yet</p>
            <p className="text-xs text-muted-foreground/70">
              Your SDK calls will appear here
            </p>
          </div>
        ) : (
          transactions.map((tx) => (
            <div
              key={tx.id}
              className="rounded-lg border border-border bg-background/50 overflow-hidden"
            >
              <button
                onClick={() => toggleExpand(tx.id)}
                className="w-full p-3 text-left hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {expandedTx === tx.id ? (
                      <ChevronDown className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    )}
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-sm font-medium">{tx.type}</span>
                        <span
                          className={cn(
                            "text-xs px-2 py-0.5 rounded-full font-medium",
                            tx.status === "success" && "bg-primary/20 text-primary",
                            tx.status === "pending" && "bg-warning/20 text-warning",
                            tx.status === "error" && "bg-destructive/20 text-destructive"
                          )}
                        >
                          {tx.status}
                        </span>
                      </div>
                      <span className="text-xs text-muted-foreground font-mono">
                        {tx.timestamp}
                      </span>
                    </div>
                  </div>
                </div>
              </button>

              {expandedTx === tx.id && (
                <div className="border-t border-border bg-background/80 p-4 code-inset">
                  <pre className="text-xs font-mono overflow-x-auto">
                    {JSON.stringify(tx.data, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
