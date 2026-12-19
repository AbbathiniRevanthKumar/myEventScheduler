
import {
  BellRing,
  Radio,
  RadioOff,
  Search,
  LoaderCircle,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type Props = {
  status: string;
};

const connectionConfig = {
  CONNECTED: {
    label: "Live",
    icon: Radio,
    color: "text-completed",
    dot: "bg-completed",
    animate: true,
  },
  CONNECTING: {
    label: "Connecting",
    icon: LoaderCircle,
    color: "text-pending",
    dot: "bg-pending",
    animate: true,
  },
  RECONNECTING: {
    label: "Reconnecting",
    icon: LoaderCircle,
    color: "text-pending",
    dot: "bg-pending",
    animate: true,
  },
  DISCONNECTED: {
    label: "Disconnected",
    icon: RadioOff,
    color: "text-failed",
    dot: "bg-failed",
    animate: false,
  },
};

const Header = ({ status }: Props) => {
  const connection =
    connectionConfig[status as keyof typeof connectionConfig] ??
    connectionConfig.DISCONNECTED;

  const StatusIcon = connection.icon;

  return (
    <header className="fixed left-64 right-0 top-0 z-50 flex h-16 items-center justify-between border-b border-border bg-bg/95 px-6 backdrop-blur-md">

      {/* Search */}
      <div className="relative w-full max-w-md">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary"
        />

        <Input
          type="search"
          placeholder="Search jobs, events..."
          className="h-10 border-border bg-card pl-10 pr-4 text-sm text-text-primary placeholder:text-text-secondary focus-visible:ring-accent-primary"
        />
      </div>

      {/* Actions */}
      <div className="ml-6 flex shrink-0 items-center gap-3">

        {/* Connection Status */}
        <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2">
          <span className="relative flex h-2 w-2">
            {connection.animate && (
              <span
                className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-50 ${connection.dot}`}
              />
            )}
            <span
              className={`relative inline-flex h-2 w-2 rounded-full ${connection.dot}`}
            />
          </span>

          <StatusIcon
            size={16}
            className={`${connection.color} ${
              connection.animate && status !== "CONNECTED"
                ? "animate-spin"
                : ""
            }`}
          />

          <span className={`text-xs font-semibold ${connection.color}`}>
            {connection.label}
          </span>
        </div>

        {/* Notifications */}
        <Button
          variant="ghost"
          size="icon"
          className="relative h-10 w-10 rounded-lg text-text-secondary transition-colors hover:bg-surface hover:text-text-primary"
          aria-label="Notifications"
        >
          <BellRing size={19} />

          {/* Notification indicator */}
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-failed ring-2 ring-bg" />
        </Button>
      </div>
    </header>
  );
};

export default Header;
