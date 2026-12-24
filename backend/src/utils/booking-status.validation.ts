
import { z } from "zod";

export const updateBookingStatusSchema = z.object({
  status: z.enum([
    "accepted",
    "rejected",
    "quoted",
  ]),

  admin_notes: z
    .string()
    .trim()
    .max(2000)
    .optional(),
});

export type UpdateBookingStatusInput = z.infer<
  typeof updateBookingStatusSchema
>;
