import nodemailer from "nodemailer"


export const getTransporter = () => {
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = process.env.SMTP_PORT;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  //   const smtpService = process.env.SMTP_SERVICE;

  // Validate all required environment variables
  if (!smtpHost || !smtpPort || !smtpUser || !smtpPass) {
    throw new Error(
      "Missing SMTP configuration. Please check your environment variables: SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS",
    );
  }

  return nodemailer.createTransport({
    host: smtpHost,
    port: Number(smtpPort),
    secure: Number(smtpPort) === 465, // 465 = SSL, 587 = STARTTLS
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });
};