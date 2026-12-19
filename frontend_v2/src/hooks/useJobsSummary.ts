import { useMemo } from "react";
import { useJobs } from "./useJobs";
import { JobStatus } from "@/enums/jobs";

export const useJobsSummary = () => {
  const { isLoading, data, error } = useJobs({});

  const recentJobs = useMemo(() => {
    const jobs = data?.rows ?? [];

    return jobs.slice(0, 5);
  }, [data?.rows]);

  const [totalJobs, runningJobs,failedJobs,pendingJobs,completedJobs] = useMemo(() => {
    let pendingJobs = 0,
      failedJobs = 0,
      completedJobs = 0,
      runningJobs = 0;
    data?.rows.map((job:any) => {
      if (job.status === JobStatus.FAILED || job.status === JobStatus.DEAD_LETTER) {
        failedJobs += 1;
      }
      if (job.status === JobStatus.PENDING) {
        pendingJobs += 1;
      }
      if (job.status === JobStatus.COMPLETED) {
        completedJobs += 1;
      }
      if (job.status === JobStatus.RUNNING) {
        runningJobs += 1;
      }
    });
    return [data?.total,runningJobs,failedJobs,pendingJobs,completedJobs];
  }, [data?.total,data?.rows]);

  return {
    isLoading,
    error,
    data: {
      recentJobs,
      totalJobs,
      pendingJobs,
      failedJobs,
      completedJobs,
      runningJobs
    },
  };
};
