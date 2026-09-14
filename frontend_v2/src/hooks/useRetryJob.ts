import { retryJob } from "@/api/jobsApi";
import type { JobRetryParams } from "@/types/job.types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useRetryJob = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: JobRetryParams) => retryJob(params),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["jobs"],
      });
      toast.success("Job queued for retry");
    },

    onError : ()=>{
      toast.error("Failed to retry job");
    }
  });
};
