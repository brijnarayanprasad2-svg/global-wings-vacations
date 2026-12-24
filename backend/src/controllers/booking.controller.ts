
import type { Request, Response } from "express";
import { randomBytes } from "crypto";

import db from "../config/database.js";
import { createBookingSchema } from "../utils/booking.validation.js";
import { sendEmail } from "../services/email.service.js";

import {
  bookingReceivedEmail,
  adminNewBookingEmail,
} from "../services/email.templates.js";

export const createBooking = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const validation = createBookingSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: "Invalid booking information.",
        errors: validation.error.issues,
      });
      return;
    }

    const booking = validation.data;

    const bookingReference = `GWV-${Date.now()}-${randomBytes(3)
      .toString("hex")
      .toUpperCase()}`;

    // Save booking in MySQL
    await db.execute(
      `INSERT INTO booking_requests (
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
        service_details
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        bookingReference,
        booking.customer_name,
        booking.customer_email,
        booking.customer_phone,
        booking.service_type,
        booking.travel_from || null,
        booking.travel_to || null,
        booking.travel_date || null,
        booking.return_date || null,
        booking.passengers,
        booking.service_details
          ? JSON.stringify(booking.service_details)
          : null,
      ]
    );

    // Confirm booking to customer immediately
    res.status(201).json({
      success: true,
      message: "Booking request submitted successfully!",
      booking_reference: bookingReference,
    });

    // Send emails without making a saved booking fail
    const adminEmail = process.env.ADMIN_EMAIL;

    const emailTasks = [
      sendEmail({
        to: booking.customer_email,
        subject: `Booking Received - ${bookingReference}`,
        html: bookingReceivedEmail(
          booking.customer_name,
          bookingReference
        ),
      }),
    ];

    if (adminEmail) {
      emailTasks.push(
        sendEmail({
          to: adminEmail,
          subject: `New Booking - ${bookingReference}`,
          html: adminNewBookingEmail(
            booking.customer_name,
            booking.customer_email,
            bookingReference,
            booking.service_type
          ),
        })
      );
    }

    const emailResults = await Promise.allSettled(emailTasks);

    emailResults.forEach((result) => {
      if (result.status === "rejected") {
        console.error("Booking notification email failed:", result.reason);
      }
    });
  } catch (error) {
    console.error("Booking creation error:", error);

    if (!res.headersSent) {
      res.status(500).json({
        success: false,
        message: "Unable to submit booking request. Please try again.",
      });
    }
  }
};
