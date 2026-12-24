
import { Router } from "express";

import { createBookingQuote } from "../controllers/quote.controller.js";
import { authenticateAdmin } from "../middleware/auth.middleware.js";

const router = Router();

// Protected quotation creation API
router.post("/:id/quote", authenticateAdmin, createBookingQuote);

export default router;
