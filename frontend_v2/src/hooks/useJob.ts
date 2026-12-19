import { getJob } from "@/api/jobsApi";
import type { JobParams } from "@/types/job.types";
import { useQuery } from "@tanstack/react-query";

export const useJob = (params: JobParams) => {
  return useQuery({
    queryKey: ["job", params],
    queryFn: () => getJob(params),
    placeholderData: (previoudData) => previoudData,
  });
};
