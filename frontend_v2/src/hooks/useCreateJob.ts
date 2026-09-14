import { createJob, type CreateJobRequest } from "@/api/jobsApi";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useCreateJob = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (job: CreateJobRequest) => createJob(job),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["jobs"],
      });
    },
  });
};
