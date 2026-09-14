import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Circle } from "lucide-react";

type Worker = {
  id: string;
  name: string;
  status: "ONLINE" | "OFFLINE";
};

const workers: Worker[] = [
  {
    id: "1",
    name: "worker-01",
    status: "ONLINE",
  },
  {
    id: "2",
    name: "worker-02",
    status: "ONLINE",
  },
  {
    id: "3",
    name: "worker-03",
    status: "OFFLINE",
  },
];

const WorkerStatus = () => {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-text-primary">
          Worker Status
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div className="space-y-3">
          {workers.map((worker) => (
            <div
              key={worker.id}
              className="flex items-center justify-between rounded-lg border border-border p-3"
            >
              <div className="flex items-center gap-3">
                <Circle
                  size={10}
                  fill="currentColor"
                  className={
                    worker.status === "ONLINE"
                      ? "text-completed animate animate-pulse"
                      : "text-text-secondary"
                  }
                />

                <span className="text-sm text-text-primary">
                  {worker.name}
                </span>
              </div>

              <span
                className={
                  worker.status === "ONLINE"
                    ? "text-completed"
                    : "text-text-secondary"
                }
              >
                {worker.status}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default WorkerStatus;