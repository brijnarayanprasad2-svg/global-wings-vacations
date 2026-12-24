import contactRoutes from "./routes/contact.routes.js";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bookingStatusRoutes from "./routes/booking-status.routes.js";
import bookingRoutes from "./routes/booking.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import adminBookingRoutes from "./routes/admin-booking.routes.js";
import quoteRoutes from "./routes/quote.routes.js";
import { testDatabaseConnection } from "./config/database.js";
import adminContactRoutes from "./routes/admin-contact.routes.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json({ limit: "100kb" }));
app.use(express.urlencoded({ extended: true, limit: "100kb" }));

// Health Check
app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Global Wings Vacations API is running!",
  });
});

// Customer Booking API
app.use("/api/bookings", bookingRoutes);

// Customer Contact Enquiry API
app.use("/api/contact", contactRoutes);

// Admin Login API
app.use("/api/admin", adminRoutes);

// Protected Admin Booking API
app.use("/api/admin/bookings", adminBookingRoutes);

// Protected Booking Status API
app.use("/api/admin/bookings", bookingStatusRoutes);

// Protected Quotation API
app.use("/api/admin/bookings", quoteRoutes);

app.use("/api/admin/bookings", adminBookingRoutes);

// Protected Admin Contact Enquiries API
app.use("/api/admin/contact-enquiries", adminContactRoutes);

// Test database connection before starting server
const startServer = async () => {
  const isConnected = await testDatabaseConnection();

  if (!isConnected) {
    console.error("Server startup stopped: MySQL connection failed.");
    process.exit(1);
  }

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

startServer();