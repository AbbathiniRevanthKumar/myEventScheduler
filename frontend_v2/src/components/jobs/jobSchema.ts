import { z } from "zod";

export const createJobSchema = z.object({
  name: z
    .string()
    .min(1, "Job name is required")
    .max(100, "Job name must be less than 100 characters"),

  description: z
    .string()
    .max(500, "Description must be less than 500 characters")
    .optional(),

  type: z.enum([
    "send_email",
    "generate_report",
    "webhook_call",
    "trigger_api",
  ]),

  runAt: z.date().optional(),

  maxAttempts: z
    .number()
    .min(1, "At least 1 attempt is required")
    .max(10, "Maximum 10 attempts allowed"),

  payload: z
    .string()
    .min(1, "Payload is required")
    .refine(
      (value) => {
        try {
          const parsed = JSON.parse(value);

          return (
            typeof parsed === "object" &&
            parsed !== null &&
            !Array.isArray(parsed)
          );
        } catch {
          return false;
        }
      },
      {
        message: "Payload must be a valid JSON object",
      }
    ),
});

export type CreateJobFormValues = z.infer<typeof createJobSchema>;