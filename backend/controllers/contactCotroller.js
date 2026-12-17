import nodemailer from "nodemailer";
import { isValidEmail, normalizeEmail } from "../utils/validate.js";

export const emailSender = async (req, res) => {
  const { name, email, message } = req.body ?? {};
  const normalizedEmail = normalizeEmail(email);
  if (!isValidEmail(normalizedEmail)) {
    return res
      .status(400)
      .json({ message: "Please provide a valid email address." });
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS, // Use Gmail App Password
    },
  });

  const mailOptions = {
    from: process.env.MAIL_USER,
    replyTo: normalizedEmail,
    to: process.env.MAIL_USER, // YOUR email — where you'll receive the message
    subject: `New Contact Message from ${name}`,
    text: `You received a new message from your website contact form:

Name: ${name}
Email: ${normalizedEmail}
Message: ${message}`,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ success: true, message: "Email sent successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error sending email" });
  }
};
