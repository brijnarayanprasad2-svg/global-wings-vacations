
import { z } from "zod";

const optionalDate = z
  .string()
  .date("Please enter a valid date in YYYY-MM-DD format.")
  .optional();

export const createBookingSchema = z
  .object({
    customer_name: z.string().trim().min(2).max(150),

    customer_email: z.string().trim().email().max(255),

    customer_phone: z.string().trim().min(7).max(30),

    service_type: z.enum([
      "vehicle_rental",
      "flight",
      "train",
      "tour_package",
      "hotel",
      "adventure",
    ]),

    travel_from: z.string().trim().max(255).optional(),

    travel_to: z.string().trim().max(255).optional(),

    travel_date: optionalDate,

    return_date: optionalDate,

    passengers: z.number().int().min(1).max(100).default(1),

    service_details: z
      .record(z.string(), z.unknown())
      .optional(),
  })
  .refine(
    (data) =>
      !data.travel_date ||
      !data.return_date ||
      data.return_date >= data.travel_date,
    {
      message: "Return date cannot be before travel date.",
      path: ["return_date"],
    }
  );

export type CreateBookingInput = z.infer<typeof createBookingSchema>;
