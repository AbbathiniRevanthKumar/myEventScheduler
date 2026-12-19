import { JobEventType } from "@myeventscheduler/shared/types";
import JobEvent from "../models/JobEvent";

export type CreateJobEventParams = {
  jobId: string;
  eventType: JobEventType;
  metadata?: Record<string, unknown>;
};

class JobEventRepository {
  createJobEvent = async ({
    jobId,
    eventType,
    metadata,
  }: CreateJobEventParams) => {
    return JobEvent.create({
      jobId,
      eventType,
      metadata: metadata ?? null,
      createdAt: new Date(),
    },{returning : true});
  };
}

export const jobEventRepository = new JobEventRepository();
