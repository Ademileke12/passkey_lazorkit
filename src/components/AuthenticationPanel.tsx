import { useState } from "react";
import { Key, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import confetti from "canvas-confetti";

interface AuthenticationPanelProps {
  onWalletCreated: (address: string) => void;
  isHighlighted?: boolean;
}

type AuthState = "idle" | "creating" | "success" | "error";

export default function AuthenticationPanel({ onWalletCreated, isHighlighted }: AuthenticationPanelProps) {
  const [authState, setAuthState] = useState<AuthState>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const handleCreateWallet = async () => {
    setAuthState("creating");
    setErrorMessage("");

    try {
      // Simulate passkey creation
      await new Promise((resolve) => setTimeout(resolve, 2000));
      
      // Mock wallet address generation
      const mockAddress = `${Math.random().toString(36).substring(2, 15)}...${Math.random().toString(36).substring(2, 6)}`;
      
      setAuthState("success");
      
      // Trigger confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#58A6FF", "#F0B429", "#FFFFFF"],
      });

      setTimeout(() => {
        onWalletCreated(mockAddress);
      }, 1000);
    } catch (error) {
      setAuthState("error");
      setErrorMessage("Failed to create wallet. Please try again.");
    }
  };

  return (
    <div className={`rounded-lg border bg-card p-8 transition-all duration-300 ${
      isHighlighted ? "border-primary glow-cyan animate-pulse" : "border-border"
    }`}>
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-lg bg-primary/10 p-3">
          <Key className="h-6 w-6 text-primary" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Create Wallet</h2>
          <p className="text-sm text-muted-foreground">Secure passkey-based authentication</p>
        </div>
      </div>

      {authState === "idle" && (
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Create a new Solana wallet secured by your device's biometric authentication or PIN.
            No seed phrases to remember.
          </p>
          <Button
            onClick={handleCreateWallet}
            className="w-full bg-primary hover:bg-primary/90 glow-cyan-sm"
            size="lg"
          >
            <Key className="mr-2 h-4 w-4" />
            Create Wallet with Passkey
          </Button>
        </div>
      )}

      {authState === "creating" && (
        <div className="flex flex-col items-center justify-center py-8">
          <Loader2 className="mb-4 h-12 w-12 animate-spin text-primary" />
          <p className="text-sm font-medium">Creating your wallet...</p>
          <p className="text-xs text-muted-foreground">Please complete the passkey prompt</p>
        </div>
      )}

      {authState === "success" && (
        <div className="flex flex-col items-center justify-center py-8">
          <CheckCircle2 className="mb-4 h-12 w-12 text-primary" />
          <p className="text-sm font-medium">Wallet created successfully!</p>
        </div>
      )}

      {authState === "error" && (
        <div className="space-y-4">
          <div className="flex items-start gap-3 rounded-lg border border-destructive/50 bg-destructive/10 p-4">
            <AlertCircle className="h-5 w-5 text-destructive" />
            <div>
              <p className="text-sm font-medium text-destructive">Error</p>
              <p className="text-xs text-destructive/80">{errorMessage}</p>
            </div>
          </div>
          <Button
            onClick={handleCreateWallet}
            variant="outline"
            className="w-full"
          >
            Try Again
          </Button>
        </div>
      )}
    </div>
  );
}
