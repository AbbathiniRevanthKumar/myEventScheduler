import { useJob } from "@/hooks/useJob";
import { useParams } from "react-router-dom";
import BackButton from "../common/BackButton";
import { EllipsisVertical, RotateCcw } from "lucide-react";
import { Button } from "../ui/button";
import ContentCard from "../common/ContentCard";
import JobStatusBadge from "./JobStatusBadge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../ui/tabs";
import { Card, CardContent } from "../ui/card";
import { formatDate } from "date-fns";
import ExecutionTimeline from "./ExecutionTimeline";
import { useRetryJob } from "@/hooks/useRetryJob";
import { actionsByStatus, type JobStatus } from "./JobActions";

type Props = {};

const Job = (_props: Props) => {
  const { id } = useParams();
  const retryJobMutation = useRetryJob();

  if (!id) {
    return;
  }
  const { data: job, isLoading, isError } = useJob({ id });

  const handleRetry = async () => {
    // console.log("Retry job:", id);
    await retryJobMutation.mutateAsync({ jobId: id });
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <div>Failed to load job</div>;
  }

  if (!job) {
    return <div>Job not found</div>;
  }
  return (
    <div className="space-y-6">
      <BackButton backText="jobs" />
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-col space-y-2">
          <div className="text-2xl font-semibold text-text-primary">
            {job.name}
          </div>
          <div className="text-sm font-light  text-text-secondary">
            {job.description}
          </div>
        </div>
        <div className="flex items-center justify-between gap-4">
          <JobStatusBadge status={job.status} />
          {actionsByStatus[job.status as JobStatus].includes("retry") && (
            <Button
              variant={"outline"}
              className={" cursor-pointer"}
              size={"lg"}
              onClick={handleRetry}
            >
              <RotateCcw size={14} />
              <div>Retry</div>
            </Button>
          )}
          {/* <Button variant={"outline"} className={" cursor-pointer"} size={"lg"}>
            <EllipsisVertical />
          </Button> */}
        </div>
      </div>
      <div className="grid grid-cols-5 gap-4">
        <ContentCard
          title="jobId"
          value={String(job.id).slice(0, 15) + "..."}
        />
        <ContentCard
          title="createdAt"
          value={new Date(job.createdAt).toLocaleString()}
        />
      </div>
      <Tabs defaultValue="overview" className={"space-y-4"}>
        <TabsList className={"grid grid-cols-4"} variant={"line"}>
          <TabsTrigger value="overview">Overview</TabsTrigger>

          <TabsTrigger value="payload">Payload</TabsTrigger>

          <TabsTrigger value="error">Error</TabsTrigger>

          <TabsTrigger value="logs">Logs</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="space-y-6">
            <div className="grid grid-cols-4 gap-4">
              <ContentCard title="Type" value={job.type} />
              <ContentCard title="Attempts" value={String(job.attempts)} />
              <ContentCard
                title="Max Attempts"
                value={String(job.maxAttempts)}
              />
              <ContentCard
                title="Run At"
                value={formatDate(job.runAt, "PPP p")}
              />
            </div>
            <ExecutionTimeline events={job.events} />
          </div>
        </TabsContent>

        <TabsContent value="payload">
          <Card>
            <CardContent>
              <pre className="overflow-auto text-sm">
                {JSON.stringify(job.payload, null, 2)}
              </pre>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="error">
          <Card>
            <CardContent>{job.error?.message ?? "No error"}</CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="logs">
          <Card>
            <CardContent>Logs coming soon...</CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Job;
