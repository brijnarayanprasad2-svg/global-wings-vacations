import "dotenv/config";

import mysql from "mysql2/promise";

// Use Hostinger DATABASE_URL in production.
// Use individual DB variables for local development.
const databaseUrl = process.env.DATABASE_URL;

const db = databaseUrl
  ? mysql.createPool(databaseUrl)
  : mysql.createPool({
      host: process.env.DB_HOST || "127.0.0.1",
      port: Number(process.env.DB_PORT) || 3306,
      user: process.env.DB_USER || "",
      password: process.env.DB_PASSWORD || "",
      database: process.env.DB_NAME || "",
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    });

export const testDatabaseConnection = async (): Promise<boolean> => {
  try {
    const connection = await db.getConnection();

    console.log("MySQL database connected successfully!");

    connection.release();
    return true;
  } catch (error) {
    console.error("MySQL connection failed:", error);
    return false;
  }
};

export default db;