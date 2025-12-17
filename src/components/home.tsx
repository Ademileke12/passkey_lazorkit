import { useState, useEffect } from "react";
import StatusBanner from "./StatusBanner";
import TutorialSidebar from "./TutorialSidebar";
import AuthenticationPanel from "./AuthenticationPanel";
import WalletDashboard from "./WalletDashboard";
import TransferInterface from "./TransferInterface";
import TransactionLog from "./TransactionLog";
import CodeSnippetViewer from "./CodeSnippetViewer";
import { Toaster } from "./ui/toaster";

interface Transaction {
  id: string;
  timestamp: string;
  type: string;
  status: "success" | "pending" | "error";
  data: Record<string, any>;
}

const codeSnippets = [
  {
    title: "Create Wallet with Passkey",
    description: "Initialize a new wallet using WebAuthn",
    code: `import { LazorkitSDK } from '@lazorkit/sdk';

const sdk = new LazorkitSDK({
  network: 'devnet',
  apiKey: process.env.LAZORKIT_API_KEY
});

// Create wallet with passkey
const wallet = await sdk.auth.createWalletWithPasskey({
  username: 'user@example.com',
  displayName: 'User Name'
});

console.log('Wallet Address:', wallet.address);`,
  },
  {
    title: "Execute Gasless Transfer",
    description: "Send USDC without paying gas fees",
    code: `import { LazorkitSDK } from '@lazorkit/sdk';

const sdk = new LazorkitSDK({
  network: 'devnet',
  apiKey: process.env.LAZORKIT_API_KEY
});

// Execute gasless USDC transfer
const tx = await sdk.transfer.sendUSDC({
  recipient: 'recipient_address_here',
  amount: 10.00,
  gasless: true
});

console.log('Transaction Hash:', tx.hash);
console.log('View on Solscan:', tx.explorerUrl);`,
  },
  {
    title: "Session Management",
    description: "Automatic reconnection and persistence",
    code: `import { LazorkitSDK } from '@lazorkit/sdk';

const sdk = new LazorkitSDK({
  network: 'devnet',
  apiKey: process.env.LAZORKIT_API_KEY,
  autoReconnect: true
});

// Check for existing session
const session = await sdk.auth.getSession();

if (session) {
  console.log('Session restored:', session.wallet.address);
} else {
  console.log('No active session');
}

// Listen for session changes
sdk.auth.onSessionChange((session) => {
  if (session) {
    console.log('User connected:', session.wallet.address);
  } else {
    console.log('User disconnected');
  }
});`,
  },
];

function Home() {
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [balance, setBalance] = useState(100.00);
  const [activeTutorial, setActiveTutorial] = useState<string | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  // Simulate session persistence
  useEffect(() => {
    const savedAddress = localStorage.getItem("wallet_address");
    const savedBalance = localStorage.getItem("wallet_balance");
    
    if (savedAddress) {
      setWalletAddress(savedAddress);
      if (savedBalance) {
        setBalance(parseFloat(savedBalance));
      }
      
      // Add session restored transaction
      addTransaction({
        type: "SESSION_RESTORED",
        status: "success",
        data: {
          address: savedAddress,
          method: "sdk.auth.getSession()",
          autoReconnect: true,
        },
      });
    }
  }, []);

  const handleWalletCreated = (address: string) => {
    setWalletAddress(address);
    localStorage.setItem("wallet_address", address);
    localStorage.setItem("wallet_balance", balance.toString());
    
    addTransaction({
      type: "WALLET_CREATED",
      status: "success",
      data: {
        address,
        method: "sdk.auth.createWalletWithPasskey()",
        network: "devnet",
      },
    });
  };

  const handleTransferComplete = (recipient: string, amount: number, txHash: string) => {
    const newBalance = balance - amount;
    setBalance(newBalance);
    localStorage.setItem("wallet_balance", newBalance.toString());
    
    addTransaction({
      type: "GASLESS_TRANSFER",
      status: "success",
      data: {
        recipient,
        amount,
        txHash,
        method: "sdk.transfer.sendUSDC()",
        gasless: true,
        explorerUrl: `https://solscan.io/tx/${txHash}?cluster=devnet`,
      },
    });
  };

  const addTransaction = (tx: Omit<Transaction, "id" | "timestamp">) => {
    const newTx: Transaction = {
      ...tx,
      id: Math.random().toString(36).substring(7),
      timestamp: new Date().toLocaleTimeString(),
    };
    setTransactions((prev) => [newTx, ...prev]);
  };

  const getHighlightedComponent = () => {
    switch (activeTutorial) {
      case "passkey-setup":
        return "auth";
      case "gasless-transfer":
        return "transfer";
      case "session-management":
        return "dashboard";
      default:
        return null;
    }
  };

  const highlighted = getHighlightedComponent();

  return (
    <div className="min-h-screen bg-background dot-grid">
      <StatusBanner
        isConnected={!!walletAddress}
        network="Solana Devnet"
        sdkVersion="1.0.0"
      />

      <div className="flex">
        <TutorialSidebar
          activeTutorial={activeTutorial}
          onSelectTutorial={setActiveTutorial}
        />

        <main className="flex-1 p-12">
          <div className="mx-auto max-w-6xl">
            {/* Header */}
            <div className="mb-12">
              <h1 className="mb-3 text-4xl font-bold">Lazorkit SDK Starter Kit</h1>
              <p className="text-lg text-muted-foreground">
                Learn how to integrate passkey-based wallets and gasless transfers on Solana
              </p>
            </div>

            {/* Main Content Grid */}
            <div className="space-y-8">
              {!walletAddress ? (
                <AuthenticationPanel
                  onWalletCreated={handleWalletCreated}
                  isHighlighted={highlighted === "auth"}
                />
              ) : (
                <>
                  {/* Wallet Dashboard */}
                  <WalletDashboard
                    address={walletAddress}
                    balance={balance}
                    isHighlighted={highlighted === "dashboard"}
                  />

                  {/* Transfer Interface */}
                  <TransferInterface
                    balance={balance}
                    onTransferComplete={handleTransferComplete}
                    isHighlighted={highlighted === "transfer"}
                  />

                  {/* Two Column Layout */}
                  <div className="grid gap-8 lg:grid-cols-2">
                    <TransactionLog transactions={transactions} />
                    <CodeSnippetViewer snippets={codeSnippets} />
                  </div>
                </>
              )}
            </div>
          </div>
        </main>
      </div>

      <Toaster />
    </div>
  );
}

export default Home
