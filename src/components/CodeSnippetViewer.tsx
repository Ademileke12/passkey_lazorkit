import { useState } from "react";
import { Code, ChevronDown, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CodeSnippet {
  title: string;
  description: string;
  code: string;
}

interface CodeSnippetViewerProps {
  snippets: CodeSnippet[];
}

export default function CodeSnippetViewer({ snippets }: CodeSnippetViewerProps) {
  const [expandedSnippet, setExpandedSnippet] = useState<number | null>(null);

  const toggleSnippet = (index: number) => {
    setExpandedSnippet(expandedSnippet === index ? null : index);
  };

  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-lg bg-primary/10 p-2">
          <Code className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-bold">Code Examples</h2>
          <p className="text-xs text-muted-foreground">SDK implementation reference</p>
        </div>
      </div>

      <div className="space-y-3">
        {snippets.map((snippet, index) => (
          <div
            key={index}
            className="rounded-lg border border-border bg-background/50 overflow-hidden"
          >
            <Button
              variant="ghost"
              onClick={() => toggleSnippet(index)}
              className="w-full justify-start p-4 h-auto hover:bg-muted/30"
            >
              <div className="flex items-center gap-3 w-full">
                {expandedSnippet === index ? (
                  <ChevronDown className="h-4 w-4 text-muted-foreground shrink-0" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
                )}
                <div className="text-left flex-1">
                  <div className="font-mono text-sm font-medium">{snippet.title}</div>
                  <div className="text-xs text-muted-foreground">{snippet.description}</div>
                </div>
              </div>
            </Button>

            {expandedSnippet === index && (
              <div className="border-t border-border bg-background p-4 code-inset">
                <pre className="text-xs font-mono overflow-x-auto">
                  <code className="language-typescript">{snippet.code}</code>
                </pre>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
