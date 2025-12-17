import { useState } from "react";
import { Send, Zap, Loader2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

interface TransferInterfaceProps {
  balance: number;
  onTransferComplete: (recipient: string, amount: number, txHash: string) => void;
  isHighlighted?: boolean;
}

export default function TransferInterface({ balance, onTransferComplete, isHighlighted }: TransferInterfaceProps) {
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState([10]);
  const [showPreview, setShowPreview] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);

  const handlePreview = () => {
    if (recipient && amount[0] > 0) {
      setShowPreview(true);
    }
  };

  const handleConfirm = async () => {
    setIsProcessing(true);
    
    // Simulate transaction
    await new Promise((resolve) => setTimeout(resolve, 2500));
    
    const mockTxHash = `${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;
    setTxHash(mockTxHash);
    setIsProcessing(false);
    
    setTimeout(() => {
      onTransferComplete(recipient, amount[0], mockTxHash);
      setShowPreview(false);
      setTxHash(null);
      setRecipient("");
      setAmount([10]);
    }, 2000);
  };

  return (
    <>
      <div className={`rounded-lg border bg-card p-6 transition-all duration-300 ${
        isHighlighted ? "border-primary glow-cyan animate-pulse" : "border-border"
      }`}>
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-primary/10 p-3">
              <Send className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Transfer USDC</h2>
              <p className="text-xs text-muted-foreground">Send tokens without gas fees</p>
            </div>
          </div>
          <Badge className="bg-warning/20 text-warning border-warning/30">
            <Zap className="mr-1 h-3 w-3" />
            No Fees
          </Badge>
        </div>

        <div className="space-y-6">
          {/* Recipient Address */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Recipient Address</label>
            <Input
              placeholder="Enter Solana address..."
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              className="font-mono text-sm bg-background/50 border-border"
            />
          </div>

          {/* Amount Slider */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Amount</label>
              <span className="font-mono text-lg font-semibold text-primary tabular-nums">
                {amount[0].toFixed(2)} USDC
              </span>
            </div>
            <Slider
              value={amount}
              onValueChange={setAmount}
              max={balance}
              step={0.01}
              className="py-4"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>0 USDC</span>
              <span>{balance.toFixed(2)} USDC</span>
            </div>
          </div>

          {/* Preview Button */}
          <Button
            onClick={handlePreview}
            disabled={!recipient || amount[0] <= 0 || amount[0] > balance}
            className="w-full bg-primary hover:bg-primary/90 glow-cyan-sm"
            size="lg"
          >
            <Send className="mr-2 h-4 w-4" />
            Preview Transfer
          </Button>
        </div>
      </div>

      {/* Preview Modal */}
      <Dialog open={showPreview} onOpenChange={setShowPreview}>
        <DialogContent className="bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-2xl">Confirm Transfer</DialogTitle>
            <DialogDescription>
              Review the transaction details before confirming
            </DialogDescription>
          </DialogHeader>

          {!isProcessing && !txHash && (
            <>
              <div className="space-y-4 py-4">
                <div className="rounded-lg border border-border bg-background/50 p-4">
                  <label className="mb-2 block text-xs font-medium text-muted-foreground">
                    RECIPIENT
                  </label>
                  <code className="font-mono text-sm break-all">{recipient}</code>
                </div>

                <div className="rounded-lg border border-border bg-background/50 p-4">
                  <label className="mb-2 block text-xs font-medium text-muted-foreground">
                    AMOUNT
                  </label>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-2xl font-semibold tabular-nums">
                      {amount[0].toFixed(2)}
                    </span>
                    <span className="text-sm text-muted-foreground">USDC</span>
                  </div>
                </div>

                <div className="rounded-lg border border-warning/30 bg-warning/10 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Transaction Fee</span>
                    <Badge className="bg-warning/20 text-warning border-warning/30">
                      <Zap className="mr-1 h-3 w-3" />
                      Gasless
                    </Badge>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">
                    This transaction is sponsored and requires no gas fees
                  </p>
                </div>
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setShowPreview(false)}>
                  Cancel
                </Button>
                <Button onClick={handleConfirm} className="bg-primary hover:bg-primary/90">
                  Confirm Transfer
                </Button>
              </DialogFooter>
            </>
          )}

          {isProcessing && (
            <div className="flex flex-col items-center justify-center py-12">
              <Loader2 className="mb-4 h-12 w-12 animate-spin text-primary" />
              <p className="text-sm font-medium">Processing transaction...</p>
              <p className="text-xs text-muted-foreground">Please wait</p>
            </div>
          )}

          {txHash && (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="mb-4 rounded-full bg-primary/10 p-4">
                <Send className="h-8 w-8 text-primary" />
              </div>
              <p className="mb-2 text-lg font-semibold">Transfer Successful!</p>
              <div className="mt-4 w-full rounded-lg border border-border bg-background/50 p-4">
                <label className="mb-2 block text-xs font-medium text-muted-foreground">
                  TRANSACTION HASH
                </label>
                <code className="font-mono text-xs break-all">{txHash}</code>
              </div>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => window.open(`https://solscan.io/tx/${txHash}?cluster=devnet`, "_blank")}
              >
                View on Solscan
                <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
