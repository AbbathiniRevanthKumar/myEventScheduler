// env from .env file for now
import dotenv from "dotenv";
import path from "path";
const appEnv = process.env.APP_ENV || "development";
const envFilePath = path.resolve(process.cwd(), `.env.${appEnv}`);

dotenv.config({ path: envFilePath });

console.log(`Using env variables from file - ${envFilePath}`);

export const envConstants = {
  APP_ENV: appEnv,
  REDIS_HOST: process.env.REDIS_HOST || "localhost",
  REDIS_PORT: process.env.REDIS_PORT || 6379,
  SCHEDULER_SERVICE_BASE_URL:
    process.env.SCHEDULER_SERVICE_BASE_URL || "http://localhost:9001",
  SMTP_HOST: process.env.SMTP_HOST,
  SMTP_PORT: process.env.SMTP_PORT || 587,
  SMTP_USER: process.env.SMTP_USER,
  SMTP_PASS: process.env.SMTP_PASS,
};
