import { BookOpen, Key, Send, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

interface Tutorial {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
}

interface TutorialSidebarProps {
  activeTutorial: string | null;
  onSelectTutorial: (id: string) => void;
}

const tutorials: Tutorial[] = [
  {
    id: "passkey-setup",
    title: "Passkey Setup",
    icon: <Key className="h-4 w-4" />,
    description: "Create a wallet using WebAuthn passkeys",
  },
  {
    id: "gasless-transfer",
    title: "Gasless Transfer",
    icon: <Send className="h-4 w-4" />,
    description: "Send USDC without paying gas fees",
  },
  {
    id: "session-management",
    title: "Session Management",
    icon: <RefreshCw className="h-4 w-4" />,
    description: "Automatic reconnection and persistence",
  },
];

export default function TutorialSidebar({ activeTutorial, onSelectTutorial }: TutorialSidebarProps) {
  return (
    <aside className="w-[280px] border-r border-border bg-card/30 backdrop-blur-sm">
      <div className="sticky top-0 p-6">
        <div className="mb-6 flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-bold">Tutorials</h2>
        </div>
        <nav className="space-y-2">
          {tutorials.map((tutorial) => (
            <button
              key={tutorial.id}
              onClick={() => onSelectTutorial(tutorial.id)}
              className={cn(
                "w-full rounded-lg border p-4 text-left transition-all duration-200",
                activeTutorial === tutorial.id
                  ? "border-primary bg-primary/10 glow-cyan-sm"
                  : "border-border bg-card hover:border-primary/50 hover:bg-card/80"
              )}
            >
              <div className="mb-2 flex items-center gap-2">
                <div className={cn(
                  "rounded p-1",
                  activeTutorial === tutorial.id ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                )}>
                  {tutorial.icon}
                </div>
                <h3 className="text-sm font-semibold">{tutorial.title}</h3>
              </div>
              <p className="text-xs text-muted-foreground">{tutorial.description}</p>
            </button>
          ))}
        </nav>
      </div>
    </aside>
  );
}
