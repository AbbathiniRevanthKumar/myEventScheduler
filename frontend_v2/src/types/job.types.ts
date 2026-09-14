export type JobQueryParams = {
  search?: string;
  status?: string;
  limit?: number;
  offset?: number;
};

export type Job = {
  id: string;
  name: string;
  type: string;
  status: "PENDING" | "RUNNING" | "COMPLETED" | "FAILED";
  runAt: string;
  attempts: number;
};
