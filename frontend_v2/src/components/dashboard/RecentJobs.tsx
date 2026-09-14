import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import JobStatusBadge from "@/components/jobs/JobStatusBadge";

const recentJobs = [
  {
    id: "1",
    name: "generate-report",
    type: "generate_report",
    status: "COMPLETED" as const,
  },
  {
    id: "2",
    name: "send-welcome-email",
    type: "send_email",
    status: "RUNNING" as const,
  },
  {
    id: "3",
    name: "github-webhook",
    type: "webhook_call",
    status: "FAILED" as const,
  },
  {
    id: "4",
    name: "sync-user-data",
    type: "trigger_api",
    status: "PENDING" as const,
  },
];

const RecentJobs = () => {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-text-primary">
          Recent Jobs
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div className="space-y-3">
          {recentJobs.map((job) => (
            <div
              key={job.id}
              className="flex items-center justify-between rounded-lg border border-border p-3"
            >
              <div>
                <div className="font-medium text-text-primary">
                  {job.name}
                </div>

                <div className="text-xs text-text-secondary mt-1">
                  {job.type}
                </div>
              </div>

              <JobStatusBadge status={job.status} />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentJobs;