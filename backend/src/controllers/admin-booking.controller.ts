
import type { Request, Response } from "express";
import db from "../config/database.js";

export const getAllBookings = async (
  _req: Request,
  res: Response
): Promise<void> => {
  try {
    const [rows] = await db.execute(
      `SELECT
        id,
        booking_reference,
        customer_name,
        customer_email,
        customer_phone,
        service_type,
        travel_from,
        travel_to,
        travel_date,
        return_date,
        passengers,
        service_details,
        status,
        admin_notes,
        created_at,
        updated_at
      FROM booking_requests
      ORDER BY created_at DESC`
    );

    res.status(200).json({
      success: true,
      message: "Bookings fetched successfully.",
      bookings: rows,
    });
  } catch (error) {
    console.error("Fetch bookings error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch bookings.",
    });
  }
};
