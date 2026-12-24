
import { Router } from "express";

import { updateBookingStatus } from "../controllers/booking-status.controller.js";
import { authenticateAdmin } from "../middleware/auth.middleware.js";

const router = Router();

// Protected booking status update
router.patch("/:id/status", authenticateAdmin, updateBookingStatus);

export default router;
