
import { Router } from "express";

import { getAllBookings } from "../controllers/admin-booking.controller.js";
import { authenticateAdmin } from "../middleware/auth.middleware.js";

const router = Router();

// Protected admin booking list
router.get("/", authenticateAdmin, getAllBookings);

export default router;
