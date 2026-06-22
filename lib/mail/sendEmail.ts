import dbConnect from "../db/dbConnect";
import { getTransporter } from "./transporter";

interface SendEmailParams {
  senderText?: string;
  receiver?: string;
  subject: string;
  body: string;
  replyTo?: string;
  attachments?: any[];
  purpose: string; // 🚨 NEW: Requires a purpose for the log
}

export async function sendEmail({
  senderText,
  receiver,
  subject,
  body,
  replyTo,
  attachments,
  purpose, // 🚨 Pass this down from your routes
}: SendEmailParams) {
  // Ensure DB is connected so we can write the log
  await dbConnect();

  const transporter = getTransporter();
  const to = receiver;

  if (!to) {
    throw new Error("No receiver provided and ADMIN_EMAIL is not configured");
  }

  const smtpUser = process.env.SMTP_USER;

  if (!smtpUser) {
    throw new Error("SMTP_USER is not configured in environment variables");
  }

  const sender = senderText ? `"${senderText}" <${smtpUser}>` : smtpUser;

  const mailOptions = {
    from: sender,
    to: to,
    subject: subject,
    html: body,
    replyTo: replyTo || undefined,
    attachments: attachments || [],
  };

  try {
    // 1. Attempt to send the email
    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Email sent successfully! Message ID:", info.messageId);

    return { messageId: info.messageId };
  } catch (error: any) {
    console.error("❌ Email failed to send:", error);

    throw error; // Re-throw so the frontend UI can show the error toast
  }
}