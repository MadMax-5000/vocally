import type { AlertLanguage } from "@/lib/alerts/config";
import { normalizeWhatsAppNumber } from "@/lib/alerts/config";

const GRAPH_VERSION = process.env.ANSELIO_WA_API_VERSION?.trim() || "v21.0";
const TEMPLATE_NAME =
  process.env.ANSELIO_WA_TEMPLATE_NAME?.trim() || "client_needs_human_v1";

export class AlertNotConfiguredError extends Error {
  constructor(channel: string) {
    super(`${channel} alerts are not configured`);
    this.name = "AlertNotConfiguredError";
  }
}

export function isWhatsAppAlertsConfigured(): boolean {
  return Boolean(
    process.env.ANSELIO_WA_PHONE_NUMBER_ID?.trim() &&
      process.env.ANSELIO_WA_TOKEN?.trim(),
  );
}

function templateLanguage(language: AlertLanguage): string {
  if (language === "en") return "en_US";
  if (language === "ar") return "ar";
  return "fr";
}

type GraphResponse = {
  messages?: { id?: string }[];
  error?: { message?: string; code?: number; error_subcode?: number };
};

async function postToGraph(body: Record<string, unknown>): Promise<string> {
  const phoneNumberId = process.env.ANSELIO_WA_PHONE_NUMBER_ID?.trim();
  const token = process.env.ANSELIO_WA_TOKEN?.trim();
  if (!phoneNumberId || !token) {
    throw new AlertNotConfiguredError("WhatsApp");
  }

  const res = await fetch(
    `https://graph.facebook.com/${GRAPH_VERSION}/${phoneNumberId}/messages`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
    },
  );

  const data = (await res.json().catch(() => null)) as GraphResponse | null;
  if (!res.ok || data?.error) {
    throw new Error(
      data?.error?.message ?? `WhatsApp alert failed with status ${res.status}`,
    );
  }
  return data?.messages?.[0]?.id ?? "unknown";
}

/**
 * Sends a WhatsApp alert from Anselio's own notification number.
 *
 * Free-form text only works inside the 24h customer-service window, so we try
 * it first and fall back to the approved utility template (which is the normal
 * path for a business-initiated alert).
 */
export async function sendWhatsAppAlert(input: {
  to: string;
  body: string;
  language: AlertLanguage;
  templateParams: [string, string, string, string];
}): Promise<{ messageId: string }> {
  const to = normalizeWhatsAppNumber(input.to);
  if (!to) throw new Error("Alert WhatsApp number is invalid");

  try {
    const messageId = await postToGraph({
      messaging_product: "whatsapp",
      to,
      type: "text",
      text: { body: input.body, preview_url: true },
    });
    return { messageId };
  } catch (err) {
    // Outside the 24h window (or link/preview rejected) → approved template.
    const messageId = await postToGraph({
      messaging_product: "whatsapp",
      to,
      type: "template",
      template: {
        name: TEMPLATE_NAME,
        language: { code: templateLanguage(input.language) },
        components: [
          {
            type: "body",
            parameters: input.templateParams.map((text) => ({
              type: "text",
              text: text.slice(0, 1024),
            })),
          },
        ],
      },
    }).catch((templateErr) => {
      const first = err instanceof Error ? err.message : String(err);
      const second =
        templateErr instanceof Error ? templateErr.message : String(templateErr);
      throw new Error(`WhatsApp text failed (${first}); template failed (${second})`);
    });
    return { messageId };
  }
}
