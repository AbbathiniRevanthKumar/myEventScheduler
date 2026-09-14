import { useQuery } from "@tanstack/react-query";
import { getJobs } from "@/api/jobsApi";
import type { JobQueryParams } from "@/types/job.types";

export const useJobs = (params: JobQueryParams) => {
  let offset = 0;
  if (params.page && params.limit) {
    offset = (params.page - 1) * params.limit;
  }
  return useQuery({
    queryKey: ["jobs", { ...params, offset }],
    queryFn: () => getJobs({...params,offset}),
    placeholderData: (previoudData) => previoudData,
  });
};
