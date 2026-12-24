
import { Router } from "express";

import {
  getAllContactEnquiries,
  updateContactEnquiryStatus,
} from "../controllers/admin-contact.controller.js";

import { authenticateAdmin } from "../middleware/auth.middleware.js";

const router = Router();

// Protected admin contact enquiries list
router.get("/", authenticateAdmin, getAllContactEnquiries);

// Update contact enquiry status
router.patch("/:id/status", authenticateAdmin, updateContactEnquiryStatus);

export default router;
