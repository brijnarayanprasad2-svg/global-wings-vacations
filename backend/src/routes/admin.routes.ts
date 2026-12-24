
import { Router } from "express";
import { adminLogin } from "../controllers/admin.controller.js";

const router = Router();

// Admin login
router.post("/login", adminLogin);

export default router;

