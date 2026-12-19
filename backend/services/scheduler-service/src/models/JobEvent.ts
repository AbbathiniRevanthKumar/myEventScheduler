import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../config/db";

export interface JobEventAttributes {
  id: string;
  jobId: string;
  eventType: string;
  metadata: Record<string, unknown> | null;
  createdAt: Date;
}

export interface JobEventCreationAttributes extends Optional<
  JobEventAttributes,
  "id" | "createdAt"
> {}

export class JobEvent extends Model<JobEventAttributes, JobEventCreationAttributes> {
  declare id: string;
  declare jobId: string;
  declare eventType: string;
  declare metadata: Record<string, unknown> | null;
  declare createdAt: Date;

  static associate(models: any) {
    JobEvent.belongsTo(models.Job, {
      foreignKey: "jobId",
      targetKey: "id",
      as: "job",
    });
  }
}

JobEvent.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    jobId: {
      type: DataTypes.UUID,
      allowNull: false,
      field: "job_id",
    },

    eventType: {
      type: DataTypes.STRING(50),
      allowNull: false,
      field: "event_type",
    },

    metadata: {
      type: DataTypes.JSONB,
      allowNull: true,
    },

    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      field: "created_at",
    },
  },
  {
    sequelize,
    tableName: "job_events",
    timestamps: false,
    underscored : true,
  },
);

export default JobEvent;
