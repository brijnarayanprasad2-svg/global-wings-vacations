import { z } from "zod";

export const createContactEnquirySchema = z.object({
  name: z.string().trim().min(2, "Name must contain at least 2 characters.").max(150),

  email: z.string().trim().email("Please enter a valid email address.").max(255),

  phone: z
    .string()
    .trim()
    .max(30)
    .optional()
    .default(""),

  subject: z.string().trim().min(2).max(150),

  message: z.string().trim().min(10, "Message must contain at least 10 characters.").max(5000),
});

export type CreateContactEnquiryInput = z.infer<
  typeof createContactEnquirySchema
>;