import type { Request, Response } from "express";

import db from "../config/database.js";
import { sendEmail } from "../services/email.service.js";

import { createContactEnquirySchema } from "../utils/contact.validation.js";

import {
  contactReceivedEmail,
  adminContactEnquiryEmail,
} from "../services/email.templates.js";

export const createContactEnquiry = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const validation = createContactEnquirySchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: "Please check your enquiry information.",
        errors: validation.error.issues,
      });
      return;
    }

    const enquiry = validation.data;

    // Save enquiry in MySQL
    const [result] = await db.execute(
      `INSERT INTO contact_enquiries (
        customer_name,
        customer_email,
        customer_phone,
        subject,
        message
      ) VALUES (?, ?, ?, ?, ?)`,
      [
        enquiry.name,
        enquiry.email,
        enquiry.phone || null,
        enquiry.subject,
        enquiry.message,
      ]
    );

    const enquiryId = (result as { insertId: number }).insertId;

    // Respond after successful database insertion
    res.status(201).json({
      success: true,
      message: "Your enquiry has been submitted successfully!",
      enquiry_id: enquiryId,
    });

    // Send confirmation and admin notification emails
    const adminEmail = process.env.ADMIN_EMAIL;

    const emailTasks = [
      sendEmail({
        to: enquiry.email,
        subject: "We Received Your Enquiry - Global Wings Vacations",
        html: contactReceivedEmail(enquiry.name, enquiry.subject),
      }),
    ];

    if (adminEmail) {
      emailTasks.push(
        sendEmail({
          to: adminEmail,
          subject: `New Contact Enquiry - ${enquiry.subject}`,
          html: adminContactEnquiryEmail(
            enquiry.name,
            enquiry.email,
            enquiry.phone,
            enquiry.subject,
            enquiry.message
          ),
        })
      );
    }

    const emailResults = await Promise.allSettled(emailTasks);

    emailResults.forEach((emailResult) => {
      if (emailResult.status === "rejected") {
        console.error(
          "Contact enquiry email failed:",
          emailResult.reason
        );
      }
    });
  } catch (error) {
    console.error("Contact enquiry error:", error);

    if (!res.headersSent) {
      res.status(500).json({
        success: false,
        message: "Unable to submit your enquiry. Please try again.",
      });
    }
  }
};