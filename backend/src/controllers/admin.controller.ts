
import type { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import db from "../config/database.js";
import { adminLoginSchema } from "../utils/admin.validation.js";

export const adminLogin = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    // Validate login data
    const validation = adminLoginSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json({
        success: false,
        message: "Invalid login information.",
      });
      return;
    }

    const { email, password } = validation.data;

    // Find admin account
    const [rows] = await db.execute(
      `SELECT id, name, email, password_hash, role
       FROM admin_users
       WHERE email = ? AND is_active = TRUE
       LIMIT 1`,
      [email]
    );

    const admins = rows as Array<{
      id: number;
      name: string;
      email: string;
      password_hash: string;
      role: string;
    }>;

    if (admins.length === 0) {
      res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
      return;
    }

    const admin = admins[0];

    // Verify password
    const passwordMatches = await bcrypt.compare(
      password,
      admin.password_hash
    );

    if (!passwordMatches) {
      res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
      return;
    }

    // Create JWT token
    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      throw new Error("JWT_SECRET is not configured.");
    }

    const token = jwt.sign(
      {
        id: admin.id,
        email: admin.email,
        role: admin.role,
      },
      jwtSecret,
      {
        expiresIn: "1d",
      }
    );

    res.status(200).json({
      success: true,
      message: "Admin login successful.",
      token,
      admin: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    console.error("Admin login error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to login. Please try again.",
    });
  }
};
