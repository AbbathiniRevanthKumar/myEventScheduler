import {
  CheckCircle2,
  Circle,
  Clock3,
  PlayCircle,
  RotateCcw,
  XCircle,
  AlertCircle,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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

const eventConfig: Record<
  string,
  {
    label: string;
    description: string;
    icon: React.ElementType;
  }
> = {
  CREATED: {
    label: "Job created",
    description: "Job was created successfully",
    icon: Circle,
  },

  QUEUED: {
    label: "Job queued",
    description: "Job was added to the execution queue",
    icon: Clock3,
  },

  RUNNING: {
    label: "Execution started",
    description: "Worker started executing the job",
    icon: PlayCircle,
  },

  RETRYING: {
    label: "Retry scheduled",
    description: "Job will be retried",
    icon: RotateCcw,
  },

  FAILED: {
    label: "Execution failed",
    description: "Job execution failed",
    icon: XCircle,
  },

  COMPLETED: {
    label: "Execution completed",
    description: "Job completed successfully",
    icon: CheckCircle2,
  },

  DEAD_LETTER: {
    label: "Moved to dead letter",
    description: "Job exceeded the maximum retry attempts",
    icon: AlertCircle,
  },
};

const ExecutionTimeline = ({ events }: ExecutionTimelineProps) => {
  const sortedEvents = [...events].sort(
    (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Execution Timeline</CardTitle>
      </CardHeader>

      <CardContent>
        {events.length === 0 && (
          <div className="py-8 text-center text-sm text-muted-foreground">
            No execution events yet.
          </div>
        )}
        {events.length > 0 && (
          <div className="space-y-0 min-h-12 max-h-96 overflow-auto scrollbar-thin scrollbar-thumb-accent">
            {sortedEvents.map((event, index) => {
              const config = eventConfig[event.eventType] ?? {
                label: event.eventType,
                description: "Job event",
                icon: Circle,
              };

              const Icon = config.icon;

              const isLast = index === sortedEvents.length - 1;

              return (
                <div key={event.id} className="relative flex gap-4">
                  {/* Timeline icon */}
                  <div className="relative flex flex-col items-center">
                    <div className="flex size-9 items-center justify-center rounded-full border bg-background">
                      <Icon className="size-4" />
                    </div>

                    {!isLast && (
                      <div className="absolute top-9 h-full w-px bg-border" />
                    )}
                  </div>

                  {/* Event content */}
                  <div className={`flex-1 ${!isLast ? "pb-8" : ""}`}>
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-medium">{config.label}</p>

                        <p className="text-sm text-muted-foreground">
                          {config.description}
                        </p>
                      </div>

                      <Badge variant="outline">
                        {new Date(event.createdAt).toLocaleTimeString()}
                      </Badge>
                    </div>

                    {event.metadata && (
                      <pre className="mt-3 overflow-x-auto rounded-md bg-muted p-3 text-xs">
                        {JSON.stringify(event.metadata, null, 2)}
                      </pre>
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
