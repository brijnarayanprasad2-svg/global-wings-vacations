
import type { Request, Response } from "express";

import db from "../config/database.js";
import { updateBookingStatusSchema } from "../utils/booking-status.validation.js";
import { sendEmail } from "../services/email.service.js";
import { bookingStatusEmail } from "../services/email.templates.js";

export const updateBookingStatus = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const bookingId = Number(req.params.id);

    if (!Number.isSafeInteger(bookingId) || bookingId <= 0) {
      res.status(400).json({
        success: false,
        message: "Invalid booking ID.",
      });
      return;
    }

    const validation = updateBookingStatusSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: "Invalid booking status information.",
        errors: validation.error.issues,
      });
      return;
    }

    const { status, admin_notes } = validation.data;

    if (status === "quoted") {
      res.status(400).json({
        success: false,
        message: "Please use the quotation API to send a quote.",
      });
      return;
    }

    // Find booking
    const [rows] = await db.execute(
      `SELECT booking_reference, customer_name, customer_email
       FROM booking_requests
       WHERE id = ?
       LIMIT 1`,
      [bookingId]
    );

    const bookings = rows as Array<{
      booking_reference: string;
      customer_name: string;
      customer_email: string;
    }>;

    if (bookings.length === 0) {
      res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
      return;
    }

    const booking = bookings[0];

    // Update booking status
    await db.execute(
      `UPDATE booking_requests
       SET status = ?, admin_notes = ?
       WHERE id = ?`,
      [status, admin_notes ?? null, bookingId]
    );

    // Confirm update first
    res.status(200).json({
      success: true,
      message: `Booking ${status} successfully.`,
    });

    // Send customer notification
    try {
      await sendEmail({
        to: booking.customer_email,
        subject: `Booking ${status.toUpperCase()} - ${booking.booking_reference}`,
        html: bookingStatusEmail(
          booking.customer_name,
          booking.booking_reference,
          status,
          admin_notes
        ),
      });
    } catch (emailError) {
      console.error("Booking status email failed:", emailError);
    }
  } catch (error) {
    console.error("Booking status update error:", error);

    if (!res.headersSent) {
      res.status(500).json({
        success: false,
        message: "Unable to update booking status.",
      });
    }
  }
};
