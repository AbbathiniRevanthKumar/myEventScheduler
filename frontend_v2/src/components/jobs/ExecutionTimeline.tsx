
import {
  CheckCircle2,
  Circle,
  Clock3,
  PlayCircle,
  RotateCcw,
  XCircle,
  AlertCircle,
} from "lucide-react";
import type { ElementType } from "react";
import { format } from "date-fns";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

export type JobEvent = {
  id: string;
  jobId: string;
  eventType: string;
  metadata: Record<string, unknown> | null;
  createdAt: string;
};

type ExecutionTimelineProps = {
  events: JobEvent[];
};

type EventConfig = {
  label: string;
  description: string;
  icon: ElementType;
  color: string;
  badgeVariant: "default" | "secondary" | "destructive" | "outline";
};

const eventConfig: Record<string, EventConfig> = {
  CREATED: {
    label: "Job created",
    description: "Job was created successfully",
    icon: Circle,
    color: "text-text-secondary",
    badgeVariant: "outline",
  },

  QUEUED: {
    label: "Job queued",
    description: "Job was added to the execution queue",
    icon: Clock3,
    color: "text-pending",
    badgeVariant: "secondary",
  },

  RUNNING: {
    label: "Execution started",
    description: "Worker started executing the job",
    icon: PlayCircle,
    color: "text-accent-primary",
    badgeVariant: "secondary",
  },

  RETRYING: {
    label: "Retry scheduled",
    description: "Job will be retried",
    icon: RotateCcw,
    color: "text-pending",
    badgeVariant: "secondary",
  },

  FAILED: {
    label: "Execution failed",
    description: "Job execution failed",
    icon: XCircle,
    color: "text-failed",
    badgeVariant: "destructive",
  },

  COMPLETED: {
    label: "Execution completed",
    description: "Job completed successfully",
    icon: CheckCircle2,
    color: "text-completed",
    badgeVariant: "default",
  },

  DEAD_LETTER: {
    label: "Moved to dead letter",
    description: "Job exceeded the maximum retry attempts",
    icon: AlertCircle,
    color: "text-failed",
    badgeVariant: "destructive",
  },
};

const ExecutionTimeline = ({ events }: ExecutionTimelineProps) => {
  const sortedEvents = [...events].sort(
    (a, b) =>
      new Date(b.createdAt).getTime() -
      new Date(a.createdAt).getTime()
  );

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Execution Timeline</CardTitle>

          <Badge variant="outline">
            {events.length} {events.length === 1 ? "event" : "events"}
          </Badge>
        </div>
      </CardHeader>

      <CardContent>
        {sortedEvents.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <Clock3 className="mb-3 size-8 text-text-secondary" />

            <p className="text-sm font-medium text-text-primary">
              No execution events yet
            </p>

            <p className="mt-1 text-xs text-text-secondary">
              Events will appear here when this job starts processing.
            </p>
          </div>
        ) : (
          <div className="max-h-96 space-y-0 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-accent">
            {sortedEvents.map((event, index) => {
              const config = eventConfig[event.eventType] ?? {
                label: event.eventType,
                description: "Job event",
                icon: Circle,
                color: "text-text-secondary",
                badgeVariant: "outline" as const,
              };

              const Icon = config.icon;
              const isLast = index === sortedEvents.length - 1;

              const eventDate = new Date(event.createdAt);
              const isValidDate = !Number.isNaN(eventDate.getTime());

              return (
                <div key={event.id} className="flex gap-4">
                  {/* Timeline icon and connector */}
                  <div className="flex flex-col items-center">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-background">
                      <Icon className={`size-4 ${config.color}`} />
                    </div>

                    {!isLast && (
                      <div className="my-1 min-h-8 w-px flex-1 bg-border" />
                    )}
                  </div>

                  {/* Event content */}
                  <div className={`min-w-0 flex-1 ${!isLast ? "pb-7" : ""}`}>
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-text-primary">
                          {config.label}
                        </p>

                        <p className="mt-1 text-sm text-text-secondary">
                          {config.description}
                        </p>
                      </div>

                      <Badge
                        variant={config.badgeVariant}
                        className="w-fit shrink-0"
                      >
                        {isValidDate
                          ? format(eventDate, "MMM d, yyyy HH:mm:ss")
                          : "Invalid date"}
                      </Badge>
                    </div>

                    {/* Event metadata */}
                    {event.metadata &&
                      Object.keys(event.metadata).length > 0 && (
                        <details className="mt-3 rounded-md border border-border bg-muted/30">
                          <summary className="cursor-pointer px-3 py-2 text-xs font-medium text-text-secondary hover:text-text-primary">
                            View event details
                          </summary>

                          <pre className="overflow-x-auto border-t border-border p-3 text-xs text-text-secondary">
                            {JSON.stringify(event.metadata, null, 2)}
                          </pre>
                        </details>
                      )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ExecutionTimeline;
