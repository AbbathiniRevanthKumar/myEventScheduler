
import nodemailer from "nodemailer";
import { envConstants } from "./env";


const emailTransporter = nodemailer.createTransport({
  host: envConstants.SMTP_HOST,
  port: Number(envConstants.SMTP_PORT) || 587,
  secure: false,
  auth: {
    user: envConstants.SMTP_USER,
    pass: envConstants.SMTP_PASS,
  },
});

export default emailTransporter;
