import { useQuery } from "@tanstack/react-query";
import { getJobs } from "@/api/jobsApi";
import type { JobQueryParams } from "@/types/job.types";



export const useJobs = (params:JobQueryParams) => {
  return useQuery({
    queryKey: ["jobs",params],
    queryFn: ()=>getJobs(params),
  });
};