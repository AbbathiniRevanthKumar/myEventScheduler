export type JobStatus =
  | "PENDING"
  | "RUNNING"
  | "COMPLETED"
  | "FAILED"
  | "DEAD_LETTER";

export enum JOB_TYPES {
  "SEND_EMAIL" = "send_email",
  "TRIGGER_API" = "trigger_api",
  "WEBHOOK_CALL" = "webook_call",
}

export enum JobEventType {
  CREATED = "CREATED",
  QUEUED = "QUEUED",
  RUNNING = "RUNNING",
  RETRYING = "RETRYING",
  FAILED = "FAILED",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
  DEAD_LETTER = "DEAD_LETTER",
  PENDING = "QUEUED",
}
export const jobQueueName = "jobs";
