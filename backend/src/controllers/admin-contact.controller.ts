
import type { Request, Response } from "express";
import db from "../config/database.js";

export const getAllContactEnquiries = async (
  _req: Request,
  res: Response
): Promise<void> => {
  try {
    const [rows] = await db.execute(
      `SELECT
        id,
        customer_name,
        customer_email,
        customer_phone,
        subject,
        message,
        status,
        created_at
      FROM contact_enquiries
      ORDER BY created_at DESC`
    );

    res.status(200).json({
      success: true,
      message: "Contact enquiries fetched successfully.",
      enquiries: rows,
    });
  } catch (error) {
    console.error("Fetch contact enquiries error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch contact enquiries.",
    });
  }
};

export const updateContactEnquiryStatus = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const enquiryId = Number(req.params.id);
    const { status } = req.body;

    if (
      !Number.isSafeInteger(enquiryId) ||
      enquiryId <= 0
    ) {
      res.status(400).json({
        success: false,
        message: "Invalid enquiry ID.",
      });
      return;
    }

    if (!["read", "replied"].includes(status)) {
      res.status(400).json({
        success: false,
        message: "Status must be read or replied.",
      });
      return;
    }

    const [result]: any = await db.execute(
      `UPDATE contact_enquiries
       SET status = ?
       WHERE id = ?`,
      [status, enquiryId]
    );

    if (result.affectedRows === 0) {
      res.status(404).json({
        success: false,
        message: "Contact enquiry not found.",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: `Contact enquiry marked as ${status}.`,
      status,
    });
  } catch (error) {
    console.error("Update contact enquiry status error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to update contact enquiry status.",
    });
  }
};
