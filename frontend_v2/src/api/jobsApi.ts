import api from "@/lib/axios";
import type {
  JobParams,
  JobQueryParams,
  JobRetryParams,
} from "@/types/job.types";

export type CreateJobRequest = {
  name: string;
  description: string | null;
  type: "send_email" | "generate_report" | "webhook_call" | "trigger_api";
  payload: Record<string, unknown>;
  runAt: string | null;
  maxAttempts: number;
};

export const createJob = async (job: CreateJobRequest) => {
  try {
    const response = await api.post("/jobs", job, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.data ?? [];
  } catch (error) {
    console.log(error);
    throw new Error("Failed to create job");
  }
};

export const getJobs = async (params: JobQueryParams) => {
  try {
    const queryParams = new URLSearchParams();

    if (params.search) {
      queryParams.append("search", params.search);
    }

    if (params.status && params.status !== "ALL") {
      queryParams.append("status", params.status);
    }

    if (params.limit) {
      queryParams.append("limit", String(params.limit));
    }

    if (params.offset !== undefined) {
      queryParams.append("offset", String(params.offset));
    }

    const response = await api.get(`/jobs?${queryParams.toString()}`);
    const { jobs, total } = response?.data?.data ?? [];
    return { rows: jobs, total };
  } catch (error) {
    console.log(error);
    throw new Error("Fetching jobs error");
  }
};

export const retryJob = async (params: JobRetryParams) => {
  try {
    const { jobId } = params;

    const response = await api.post(`/jobs/${jobId}/retry`);
    const data = response?.data ?? [];
    return data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const getJob = async (params: JobParams) => {
  try {
    const { id } = params;
    const response = await api.get(`/jobs/${id}`);
    return response.data?.data ?? null;
  } catch (error) {
    throw error;
  }
};
