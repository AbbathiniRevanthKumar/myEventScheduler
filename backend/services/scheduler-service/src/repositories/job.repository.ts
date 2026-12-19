import { Op } from "sequelize";
import Job, { JobAttributes, JobCreationAttributes } from "../models/Job";
import { JobStatus } from "@myeventscheduler/shared";
import {JobEvent} from "../models/JobEvent";

class JobRepository {
  async createJob(data: JobCreationAttributes): Promise<Job> {
    return Job.create(data, { returning: true });
  }

  async getJobById(id: string): Promise<Job | null> {
    return Job.findByPk(id, {
      include: [
        {
          model: JobEvent,
          as: "events",
        },
      ],
    });
  }

  async listJobs(filters: {
    status?: JobStatus;
    limit?: number;
    offset?: number;
    search?: string;
  }): Promise<{ rows: Job[]; count: number }> {
    return Job.findAndCountAll({
      where: {
        ...(filters.status && { status: filters.status }),
        ...(filters.search && {
          [Op.or]: [
            { name: { [Op.iLike]: `%${filters.search}%` } },
            { type: { [Op.iLike]: `%${filters.search}%` } },
          ],
        }),
        isActive: true,
      },
      order: [["updatedAt", "DESC"]],
      limit: filters.limit ?? 50,
      offset: filters.offset ?? 0,
    });
  }

  async deleteJob(id: string): Promise<boolean> {
    const [affectedRows] = await Job.update(
      { isActive: false },
      {
        where: {
          id: id,
        },
      },
    );
    return affectedRows > 0;
  }

  async updateJob(
    id: string,
    changes: Partial<JobAttributes>,
  ): Promise<Job | null> {
    const [affectedCount, affectedRows] = await Job.update(changes, {
      where: { id: id },
      returning: true,
    });
    return affectedRows[0] ?? null;
  }
}

export const jobRepository = new JobRepository();
