
import { useJob } from "@/hooks/useJob";
import { useRetryJob } from "@/hooks/useRetryJob";
import { useParams } from "react-router-dom";
import { format } from "date-fns";
import { RotateCcw } from "lucide-react";

import BackButton from "../common/BackButton";
import ContentCard from "../common/ContentCard";
import JobStatusBadge from "./JobStatusBadge";
import ExecutionTimeline from "./ExecutionTimeline";

import { Button } from "../ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../ui/tabs";
import { Card, CardContent } from "../ui/card";

import { actionsByStatus, type JobStatus } from "./JobActions";

const Job = () => {
  const { id } = useParams();
  const retryJobMutation = useRetryJob();

  const {
    data: job,
    isLoading,
    isError,
  } = useJob({ id: id ?? "" });

  const handleRetry = async () => {
    if (!id || retryJobMutation.isPending) return;

    try {
      await retryJobMutation.mutateAsync({ jobId: id });
    } catch (error) {
      console.error("Failed to retry job:", error);
    }
  };

  if (!id) {
    return <div className="text-text-secondary">Invalid job ID</div>;
  }

  if (isLoading) {
    return <div className="text-text-secondary">Loading job...</div>;
  }

  if (isError) {
    return <div className="text-failed">Failed to load job</div>;
  }

  if (!job) {
    return <div className="text-text-secondary">Job not found</div>;
  }

  const canRetry =
    actionsByStatus[job.status as JobStatus]?.includes("retry") ?? false;

  return (
    <div className="space-y-6">
      <BackButton backText="jobs" />

      {/* Job Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="min-w-0 space-y-2">
          <h1 className="text-2xl font-semibold text-text-primary">
            {job.name}
          </h1>

          <p className="text-sm text-text-secondary">
            {job.description || "No description provided"}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <JobStatusBadge status={job.status} />

          {canRetry && (
            <Button
              variant="outline"
              size="lg"
              onClick={handleRetry}
              disabled={retryJobMutation.isPending}
            >
              <RotateCcw
                size={14}
                className={retryJobMutation.isPending ? "animate-spin" : ""}
              />
              {retryJobMutation.isPending ? "Retrying..." : "Retry"}
            </Button>
          )}
        </div>
      </div>

      {/* Job Metadata */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <ContentCard
          title="Job ID"
          value={String(job.id)}
        />

        <ContentCard
          title="Created At"
          value={format(new Date(job.createdAt), "PPP p")}
        />
      </div>

      {/* Job Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList
          className="grid w-full grid-cols-4"
          variant="line"
        >
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="payload">Payload</TabsTrigger>
          <TabsTrigger value="error">Error</TabsTrigger>
          <TabsTrigger value="logs">Logs</TabsTrigger>
        </TabsList>

        {/* Overview */}
        <TabsContent value="overview">
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <ContentCard title="Type" value={job.type} />

              <ContentCard
                title="Attempts"
                value={String(job.attempts)}
              />

              <ContentCard
                title="Max Attempts"
                value={String(job.maxAttempts)}
              />

              <ContentCard
                title="Run At"
                value={
                  job.runAt
                    ? format(new Date(job.runAt), "PPP p")
                    : "Immediate"
                }
              />
            </div>

            <ExecutionTimeline events={job.events} />
          </div>
        </TabsContent>

        {/* Payload */}
        <TabsContent value="payload">
          <Card>
            <CardContent>
              <pre className="overflow-auto rounded-md bg-muted/30 p-4 text-sm text-text-primary">
                {JSON.stringify(job.payload, null, 2)}
              </pre>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Error */}
        <TabsContent value="error">
          <Card>
            <CardContent>
              {job.error?.message ? (
                <pre className="whitespace-pre-wrap break-words text-sm text-failed">
                  {job.error.message}
                </pre>
              ) : (
                <p className="text-sm text-text-secondary">
                  No error recorded for this job.
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Logs */}
        <TabsContent value="logs">
          <Card>
            <CardContent>
              <p className="text-sm text-text-secondary">
                Logs coming soon...
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Job;
