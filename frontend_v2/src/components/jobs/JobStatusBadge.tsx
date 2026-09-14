import { Badge } from "../ui/badge";

type JobStatus = "PENDING" | "RUNNING" | "COMPLETED" | "DEAD_LETTER" | "FAILED";

type JobStatusBadgeProps = {
  status: JobStatus;
};

const statusStyles: Record<JobStatus, string> = {
  PENDING: "bg-pending/15 text-pending border-pending/30",
  RUNNING: "bg-running/15 text-running border-running/30",
  COMPLETED: "bg-completed/15 text-completed border-completed/30",
  FAILED: "bg-failed/15 text-failed border-failed/30",
  DEAD_LETTER: "bg-failed/15 text-failed border-failed/30",
};

const JobStatusBadge = ({ status }: JobStatusBadgeProps) => {
  return (
    <Badge variant={"outline"} className={statusStyles[status]}>
      {status}
    </Badge>
  );
};

export default JobStatusBadge;
