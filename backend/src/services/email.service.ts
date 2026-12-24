
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
}

export const sendEmail = async ({
  to,
  subject,
  html,
}: SendEmailOptions): Promise<void> => {
  const requiredSettings = [
    process.env.SMTP_HOST,
    process.env.SMTP_USER,
    process.env.SMTP_PASSWORD,
    process.env.ADMIN_EMAIL,
  ];

  if (requiredSettings.some((setting) => !setting)) {
    throw new Error("Email SMTP configuration is incomplete.");
  }

  await transporter.sendMail({
    from: `"Global Wings Vacations" <${process.env.SMTP_USER}>`,
    to,
    subject,
    html,
  });
};

export default transporter;
