import { useState } from "react";
import { Copy, CheckCircle2, Wallet, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";

interface WalletDashboardProps {
  address: string;
  balance: number;
  isHighlighted?: boolean;
}

export default function WalletDashboard({ address, balance, isHighlighted }: WalletDashboardProps) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    toast({
      title: "Address Copied",
      description: "Wallet address copied to clipboard",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`rounded-lg border bg-card p-6 transition-all duration-300 ${
      isHighlighted ? "border-primary glow-cyan animate-pulse" : "border-border"
    }`}>
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-primary/10 p-3">
            <Wallet className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold">Wallet Dashboard</h2>
            <p className="text-xs text-muted-foreground">Your Solana Devnet wallet</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {/* Wallet Address */}
        <div className="rounded-lg border border-border bg-background/50 p-4 code-inset">
          <label className="mb-2 block text-xs font-medium text-muted-foreground">
            WALLET ADDRESS
          </label>
          <div className="flex items-center justify-between gap-3">
            <code className="font-mono text-sm tracking-wide">{address}</code>
            <Button
              size="sm"
              variant="ghost"
              onClick={handleCopyAddress}
              className="shrink-0"
            >
              {copied ? (
                <CheckCircle2 className="h-4 w-4 text-primary" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>

        {/* Balance */}
        <div className="rounded-lg border border-border bg-background/50 p-4">
          <label className="mb-2 block text-xs font-medium text-muted-foreground">
            USDC BALANCE
          </label>
          <div className="flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-primary" />
            <span className="font-mono text-2xl font-semibold tabular-nums">
              {balance.toFixed(2)}
            </span>
            <span className="text-sm text-muted-foreground">USDC</span>
          </div>
        </div>

        {/* Network Status */}
        <div className="flex items-center justify-between rounded-lg border border-border bg-background/50 p-3">
          <span className="text-xs font-medium text-muted-foreground">Network Status</span>
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-medium text-primary">Connected</span>
          </div>
        </div>
      </div>
    </div>
  );
}
