export type JobQueryParams = {
  search?: string;
  status?: string;
  limit?: number;
  page?: number;
  offset?:number;
};

export type JobRetryParams = {
  jobId : string;
}
export type Job = {
  id: string;
  name: string;
  type: string;
  status: "PENDING" | "RUNNING" | "COMPLETED" | "FAILED";
  runAt: string;
  attempts: number;
};


export type JobParams = {
  id : string;
}