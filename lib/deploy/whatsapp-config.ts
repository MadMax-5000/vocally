import { z } from "zod";

/** E.164 phone number (with leading +). */
export const e164PhoneSchema = z
  .string()
  .trim()
  .transform((v) => v.replace(/^whatsapp:/i, "").replace(/\s/g, ""))
  .refine((v) => /^\+[1-9]\d{6,14}$/.test(v), {
    message: "Enter a valid phone number in E.164 format (e.g. +14155238886)",
  });

export function formatWhatsappDisplay(phone: string): string {
  return phone.replace(/^whatsapp:/i, "");
}

export function maskPhoneForDisplay(phone: string): string {
  const display = formatWhatsappDisplay(phone);
  if (display.length <= 7) return display;
  return `${display.slice(0, 4)}···${display.slice(-3)}`;
}

/** WhatsApp is delivered through Zernio; the API key is the only platform requirement. */
export function isZernioConfigured(): boolean {
  return Boolean(process.env.ZERNIO_API_KEY?.trim());
}

export type WhatsAppReadinessInput = {
  channelEnabled: boolean;
  agentActive: boolean;
  agentPublic: boolean;
  mappingActive: boolean;
  platformConfigured: boolean;
};

export function isWhatsAppReady(input: WhatsAppReadinessInput): boolean {
  return (
    input.platformConfigured &&
    input.channelEnabled &&
    input.agentActive &&
    input.agentPublic &&
    input.mappingActive
  );
}
