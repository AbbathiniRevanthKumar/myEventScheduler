import { z } from "zod";

export const createJobSchema = z.object({
  name: z.string().min(1, "Job name is required"),
  description: z.string().optional(),
  type: z.enum([
    "send_email",
    "generate_report",
    "webhook_call",
    "trigger_api",
  ]),
  runAt: z.date().optional(),
  maxAttempts: z.coerce.number().min(1).max(10),
  payload: z
    .string()
    .min(1, "Payload is required")
    .refine((value) => {
      try {
        JSON.parse(value);
        return true;
      } catch {
        return false;
      }
    }, "Enter valid JSON"),
});

export type CreateJobFormValues = z.infer<typeof createJobSchema>;