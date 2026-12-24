
import { Router } from "express";
import { createBooking } from "../controllers/booking.controller.js";

const router = Router();

// Customer booking submission
router.post("/", createBooking);

export default router;
