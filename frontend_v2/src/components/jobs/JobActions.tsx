import { MoreHorizontal, Eye, Pencil, RotateCcw, Trash2 } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Button } from "@/components/ui/button";
import { useRetryJob } from "@/hooks/useRetryJob";
import { useNavigate } from "react-router-dom";

type JobActionsProps = {
  jobId: string;
  jobStatus: JobStatus;
};

export type JobStatus =
  | "PENDING"
  | "RUNNING"
  | "COMPLETED"
  | "FAILED"
  | "CANCELLED"
  | "DEAD_LETTER";

type JobAction = "view" | "edit" | "cancel" | "retry";

export const actionsByStatus: Record<JobStatus, JobAction[]> = {
  PENDING: ["view", "edit", "cancel"],
  RUNNING: ["view", "cancel"],
  COMPLETED: ["view"],
  FAILED: ["view", "retry"],
  DEAD_LETTER: ["view", "retry"],
  CANCELLED: ["view", "retry"],
};

const JobActions = ({ jobId, jobStatus }: JobActionsProps) => {
  const retryJobMutation = useRetryJob();
  const navigate = useNavigate();
  const handleView = () => {
    navigate(`/jobs/${jobId}`);
  };

  const handleEdit = () => {
    console.log("Edit job:", jobId);
  };

  const handleRetry = async () => {
    // console.log("Retry job:", jobId);
    await retryJobMutation.mutateAsync({ jobId });
  };

  const handleDelete = () => {
    console.log("Delete job:", jobId);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button variant="ghost" size="icon">
          <MoreHorizontal size={18} />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        {actionsByStatus[jobStatus] &&
          actionsByStatus[jobStatus].includes("view") && (
            <DropdownMenuItem onClick={handleView}>
              <Eye />
              View
            </DropdownMenuItem>
          )}

        {actionsByStatus[`${jobStatus}`].includes("edit") && (
          <DropdownMenuItem onClick={handleEdit}>
            <Pencil />
            Edit
          </DropdownMenuItem>
        )}

        {actionsByStatus[`${jobStatus}`].includes("retry") && (
          <DropdownMenuItem onClick={handleRetry}>
            <RotateCcw />
            Retry
          </DropdownMenuItem>
        )}

        {/* {["RUNNING", "PENDING"].includes(jobStatus) && ( */}
        <>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleDelete} className="text-destructive">
            <Trash2 />
            Delete
          </DropdownMenuItem>
        </>
        {/* )} */}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default JobActions;
