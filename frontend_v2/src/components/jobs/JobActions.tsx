import { MoreHorizontal, Eye, Pencil, RotateCcw, Trash2 } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Button } from "@/components/ui/button";

type JobActionsProps = {
  jobId: string;
};

const JobActions = ({ jobId }: JobActionsProps) => {
  const handleView = () => {
    console.log("View job:", jobId);
  };

  const handleEdit = () => {
    console.log("Edit job:", jobId);
  };

  const handleRetry = () => {
    console.log("Retry job:", jobId);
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
        <DropdownMenuItem onClick={handleView}>
          <Eye />
          View
        </DropdownMenuItem>

        <DropdownMenuItem onClick={handleEdit}>
          <Pencil />
          Edit
        </DropdownMenuItem>

        <DropdownMenuItem onClick={handleRetry}>
          <RotateCcw />
          Retry
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onClick={handleDelete}
          className="text-destructive"
        >
          <Trash2 />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default JobActions;