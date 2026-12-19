import logger from "../config/logger";
import { jobEvents } from "../events/jobEvents";
import { Job, JobCreationAttributes, JobError } from "../models/Job";
import { jobQueue } from "@myeventscheduler/shared";
import { jobRepository } from "../repositories/job.repository";
import {
  CustomError,
  InvalidTransitionError,
  NotFoundError,
} from "../utils/error";
import { JobEventType, JobStatus } from "@myeventscheduler/shared/types";
import {
  CreateJobEventParams,
  jobEventRepository,
} from "../repositories/jobevent.repository";

const VALID_TRANSITIONS: Record<JobStatus, JobStatus[]> = {
  PENDING: ["RUNNING"],
  RUNNING: ["COMPLETED", "FAILED"],
  FAILED: ["PENDING", "DEAD_LETTER"],
  DEAD_LETTER: ["PENDING"],
  COMPLETED: [],
};

class JobService {
  canTransition(from: JobStatus, to: JobStatus): boolean {
    //return if the transition is valid or not
    return VALID_TRANSITIONS[from].includes(to);
  }

  private async getJobOrThrow(id: string, nextStatus: JobStatus): Promise<Job> {
    const job = await jobRepository.getJobById(id);
    if (!job) {
      throw new NotFoundError(`Job with id = ${id} not found`);
    }
    if (!this.canTransition(job.status, nextStatus)) {
      throw new InvalidTransitionError(
        `Invalid transition from ${job.status} to ${nextStatus}`,
      );
    }

    return job;
  }

  private notifyStatusChange(previousStatus: JobStatus, updatedJob: Job) {
    logger.info(`Job status change`, {
      jobId: updatedJob.id,
      status: updatedJob.status,
      previousStatus: previousStatus,
    });
    jobEvents.emit("statusChanged", {
      jobId: updatedJob.id,
      status: updatedJob.status,
      attempts: updatedJob.attempts,
      previousStatus: previousStatus,
      timestamp: new Date(),
    });
    return;
  }

  private notifyJobCreated(job: Job) {
    logger.info(`Job created`, {
      jobId: job.id,
    });
    jobEvents.emit("jobCreated", job);
    return;
  }

  private async storeJobEvent(details: CreateJobEventParams) {
    try {
      const jobEvent = await jobEventRepository.createJobEvent(details);
      jobEvents.emit("jobEventCreated", jobEvent);
    } catch (error: any) {
      logger.error("Error at storing job event", {
        jobDetails: details,
        error: error.message ?? "Error",
      });
    }
  }

  async startJob(id: string): Promise<Job | null> {
    //status from pending -> running
    //attempts++
    const job = await this.getJobOrThrow(id, "RUNNING");
    const updatedJob = await jobRepository.updateJob(id, {
      status: "RUNNING",
      attempts: job.attempts + 1,
    });

    if (!updatedJob) {
      throw new CustomError("Failed to update Job", 500, "JobUpdateError");
    }

    await this.storeJobEvent({
      jobId: updatedJob.id,
      eventType: JobEventType[updatedJob.status as JobEventType],
    });

    this.notifyStatusChange(job.status, updatedJob);
    return updatedJob;
  }

  async completeJob(id: string): Promise<Job | null> {
    //status to completed
    const job = await this.getJobOrThrow(id, "COMPLETED");
    const updatedJob = await jobRepository.updateJob(id, {
      status: "COMPLETED",
      completedAt: new Date(),
    });

    if (!updatedJob) {
      throw new CustomError("Failed to update Job", 500, "JobUpdateError");
    }
    await this.storeJobEvent({
      jobId: updatedJob.id,
      eventType: JobEventType[updatedJob.status as JobEventType],
    });
    this.notifyStatusChange(job.status, updatedJob);
    return updatedJob;
  }

  async failJob(id: string, error: JobError): Promise<Job | null> {
    //get the job by Id
    //status to fail
    //if attempts < maxAttempts ? pending : dead_letter
    //add error
    const job = await this.getJobOrThrow(id, "FAILED");
    let failedJob = await jobRepository.updateJob(id, {
      status: "FAILED",
      error: error,
    });
    if (!failedJob) {
      throw new CustomError("Failed to update Job", 500, "JobUpdateError");
    }
    this.notifyStatusChange(job.status, failedJob);
    await this.storeJobEvent({
      jobId: failedJob.id,
      eventType: JobEventType[failedJob.status as JobEventType],
      metadata: {
        error: error,
        errored_at: new Date(),
        attempt: failedJob.attempts,
      },
    });

    if (job.attempts < job.maxAttempts) {
      if (!this.canTransition("FAILED", "PENDING")) {
        throw new InvalidTransitionError(
          `Invalid transition from FAILED state to PENDING state`,
        );
      }
      const updatedJob = await jobRepository.updateJob(id, {
        status: "PENDING",
        error: null,
      });

      if (!updatedJob) {
        throw new CustomError("Failed to update Job", 500, "JobUpdateError");
      }

      await this.storeJobEvent({
        jobId: updatedJob.id,
        eventType: JobEventType[updatedJob.status as JobEventType],
      });

      this.notifyStatusChange(failedJob.status, updatedJob);

      return updatedJob;
    }
    if (!this.canTransition("FAILED", "DEAD_LETTER")) {
      throw new InvalidTransitionError(
        `Invalid transition from FAILED state to DEAD_LETTER state`,
      );
    }
    const updatedJob = await jobRepository.updateJob(id, {
      status: "DEAD_LETTER",
    });

    if (!updatedJob) {
      throw new CustomError("Failed to update Job", 500, "JobUpdateError");
    }
    await this.storeJobEvent({
      jobId: updatedJob.id,
      eventType: JobEventType[updatedJob.status as JobEventType],
    });
    this.notifyStatusChange(failedJob.status, updatedJob);
    return updatedJob;
  }

  async retryJob(id: string): Promise<Job | null> {
    //status === DEAD_LETTER
    //attempts to 0
    //status -> pending
    const job = await this.getJobOrThrow(id, "PENDING");
    await this.storeJobEvent({
      jobId: job.id,
      eventType: JobEventType.RETRYING,
      metadata: {
        attempt: job.attempts,
      },
    });
    const updatedJob = await jobRepository.updateJob(id, {
      status: "PENDING",
      attempts: 0,
      error: null,
    });
    try {
      await jobQueue.add(
        job.type,
        { jobId: job.id },
        {
          delay: Math.max(0, (job.runAt?.getTime() ?? Date.now()) - Date.now()),
        },
      );
    } catch (error) {
      logger.error("Error at queuing the job", error);
      await jobRepository.updateJob(job.id, { status: "DEAD_LETTER" });
      throw new CustomError("Error at job  queuing", 500, "JobCreationError");
    }
    if (!updatedJob) {
      throw new CustomError("Failed to update Job", 500, "JobUpdateError");
    }
    await this.storeJobEvent({
      jobId: job.id,
      eventType: JobEventType[updatedJob.status as JobEventType],
    });
    this.notifyStatusChange(job.status, updatedJob);
    return updatedJob;
  }

  async createJob(data: JobCreationAttributes) {
    const job = await jobRepository.createJob(data);
    try {
      await jobQueue.add(
        job.type,
        { jobId: job.id },
        {
          delay: Math.max(0, (job.runAt?.getTime() ?? Date.now()) - Date.now()),
        },
      );
      this.notifyJobCreated(job);
    } catch (error) {
      logger.error("Error at queuing the job", error);
      logger.info("Delete the job", job.id);
      await jobRepository.deleteJob(job.id);
      throw new CustomError(
        "Error at job creation or queuing",
        500,
        "JobCreationError",
      );
    }
    return job;
  }

  async listJobs(filters: any): Promise<{ jobs: Job[] | []; total: number }> {
    const { rows, count } = await jobRepository.listJobs(filters);
    return { jobs: rows, total: count };
  }

  async jobById(id: string): Promise<Job | null> {
    const job = await jobRepository.getJobById(id);
    return job;
  }

  async deleteJob(id: string): Promise<boolean> {
    return await jobRepository.deleteJob(id);
  }
}

export const jobService = new JobService();
