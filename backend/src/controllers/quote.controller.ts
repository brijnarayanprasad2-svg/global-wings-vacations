
import type { Request, Response } from "express";

import db from "../config/database.js";
import { createQuoteSchema } from "../utils/quote.validation.js";
import { sendEmail } from "../services/email.service.js";
import { bookingQuoteEmail } from "../services/email.templates.js";

export const createBookingQuote = async (
  req: Request,
  res: Response
): Promise<void> => {
  let connection;

  try {
    const bookingId = Number(req.params.id);
    const admin = res.locals.admin as { id: number };

    if (!Number.isSafeInteger(bookingId) || bookingId <= 0) {
      res.status(400).json({
        success: false,
        message: "Invalid booking ID.",
      });
      return;
    }

    const validation = createQuoteSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: "Invalid quotation information.",
        errors: validation.error.issues,
      });
      return;
    }

    const quote = validation.data;

    connection = await db.getConnection();
    await connection.beginTransaction();

    const [rows] = await connection.execute(
      `SELECT id, status, booking_reference,
              customer_name, customer_email
       FROM booking_requests
       WHERE id = ?
       FOR UPDATE`,
      [bookingId]
    );

    const bookings = rows as Array<{
      id: number;
      status: string;
      booking_reference: string;
      customer_name: string;
      customer_email: string;
    }>;

    if (bookings.length === 0) {
      await connection.rollback();

      res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
      return;
    }

    const booking = bookings[0];

    if (booking.status === "rejected") {
      await connection.rollback();

      res.status(409).json({
        success: false,
        message: "Cannot quote a rejected booking.",
      });
      return;
    }

    const [result] = await connection.execute(
      `INSERT INTO booking_quotes (
        booking_id,
        admin_id,
        amount,
        currency,
        description,
        valid_until,
        status
      ) VALUES (?, ?, ?, ?, ?, ?, 'sent')`,
      [
        bookingId,
        admin.id,
        quote.amount,
        quote.currency,
        quote.description,
        quote.valid_until ?? null,
      ]
    );

    await connection.execute(
      `UPDATE booking_requests
       SET status = 'quoted'
       WHERE id = ?`,
      [bookingId]
    );

    await connection.commit();

    const insertResult = result as { insertId: number };

    res.status(201).json({
      success: true,
      message: "Quotation created successfully.",
      quote_id: insertResult.insertId,
      booking_id: bookingId,
    });

    // Notify customer after saving quotation
    try {
      await sendEmail({
        to: booking.customer_email,
        subject: `Your Travel Quotation - ${booking.booking_reference}`,
        html: bookingQuoteEmail(
          booking.customer_name,
          booking.booking_reference,
          quote.amount,
          quote.currency,
          quote.description,
          quote.valid_until
        ),
      });
    } catch (emailError) {
      console.error("Quotation email failed:", emailError);
    }
  } catch (error) {
    if (connection) {
      await connection.rollback();
    }

    console.error("Create quotation error:", error);

    if (!res.headersSent) {
      res.status(500).json({
        success: false,
        message: "Unable to create quotation.",
      });
    }
  } finally {
    connection?.release();
  }
};
