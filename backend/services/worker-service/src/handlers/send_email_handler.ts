import emailTransporter from "../config/email";
import logger from "../config/logger";

type EmailPayload = {
  to: string;
  subject: string;
  text?: string;
  html?: string;
};
const sendEmail = async (payload: EmailPayload) => {
  const { to, subject, text, html } = payload;

  if (!to || !subject || (!text && !html)) {
    throw new Error("Invalid email payload");
  }

  try {
    const result = await emailTransporter.sendMail({
      from: process.env.SMTP_USER,
      to,
      subject,
      text,
      html,
    });
    return {
      messageId: result.messageId,
      accepted: result.accepted,
    };
  } catch (error) {
    logger.error(error);
    throw error;
  }
};

export const send_email_handler = async (payload: any) => {
  logger.info("Using email handler..");
  const result = await sendEmail({
    to: payload.email,
    subject: payload.subject,
    text: payload?.text || "Message from MyEventScheduler",
    html: payload?.html,
  });

  logger.info("Email handle result : ", { message: result });
};
