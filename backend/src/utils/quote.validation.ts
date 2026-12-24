
import { z } from "zod";

export const createQuoteSchema = z.object({
  amount: z
    .number()
    .positive("Quote amount must be greater than zero.")
    .max(999999999999),

  currency: z
    .string()
    .length(3)
    .default("INR"),

  description: z
    .string()
    .trim()
    .min(3)
    .max(2000),

  valid_until: z
    .string()
    .date()
    .optional(),
});

export type CreateQuoteInput = z.infer<
  typeof createQuoteSchema
>;
