import { createJob, type CreateJobRequest } from "@/api/jobsApi";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { toast } from "sonner";

export const useCreateJob = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (job: CreateJobRequest) => createJob(job),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["jobs"],
      });

      toast.success("Created job successfully");
    },

    onError: (err) => {
      const message = axios.isAxiosError(err)
        ? err.response?.data?.message
        : undefined;

      toast.error(message ?? "Failed to create job");
    },
  });
};
