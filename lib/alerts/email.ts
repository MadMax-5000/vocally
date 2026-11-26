import { sendEmail } from "@/lib/email/send";

export class AlertNotConfiguredError extends Error {
  constructor(channel: string) {
    super(`${channel} alerts are not configured`);
    this.name = "AlertNotConfiguredError";
  }
}

export async function sendAlertEmail(input: {
  to: string;
  subject: string;
  lines: string[];
}): Promise<{ messageId: string }> {
  if (!process.env.RESEND_API_KEY) {
    throw new AlertNotConfiguredError("Email");
  }
  return sendEmail({
    to: input.to,
    subject: input.subject,
    body: input.lines.join("\n"),
  });
}
