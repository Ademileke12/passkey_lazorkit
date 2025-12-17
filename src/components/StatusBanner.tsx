import { Wifi, WifiOff } from "lucide-react";

interface StatusBannerProps {
  isConnected: boolean;
  network: string;
  sdkVersion: string;
}

export default function StatusBanner({ isConnected, network, sdkVersion }: StatusBannerProps) {
  return (
    <div className="border-b border-border bg-card/50 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              {isConnected ? (
                <Wifi className="h-4 w-4 text-primary" />
              ) : (
                <WifiOff className="h-4 w-4 text-muted-foreground" />
              )}
              <span className="text-sm font-medium">
                {isConnected ? "Connected" : "Disconnected"}
              </span>
            </div>
            <div className="h-4 w-px bg-border" />
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Network:</span>
              <span className="text-sm font-mono font-semibold text-warning">{network}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">SDK Version:</span>
            <span className="text-sm font-mono">{sdkVersion}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
