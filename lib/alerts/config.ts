export type AlertLanguage = "en" | "fr" | "ar";

export type ResolvedAlertSettings = {
  /** E.164 owner number that receives WhatsApp alerts. */
  whatsapp: string | null;
  /** Secondary channel — always attempted in parallel. */
  email: string | null;
  language: AlertLanguage;
};

function parseLanguage(value: string | null | undefined): AlertLanguage {
  if (value === "en" || value === "ar") return value;
  return "fr";
}

/**
 * Resolution order: the agent's own setting → platform env default.
 * The pilot default lives in `.env.local` so no client number is hardcoded here.
 */
export function resolveAlertSettings(agent: {
  handoffAlertWhatsapp: string | null;
  handoffAlertEmail: string | null;
  handoffAlertLanguage: string | null;
}): ResolvedAlertSettings {
  return {
    whatsapp:
      agent.handoffAlertWhatsapp?.trim() ||
      process.env.HANDOFF_ALERT_WHATSAPP?.trim() ||
      null,
    email:
      agent.handoffAlertEmail?.trim() ||
      process.env.HANDOFF_ALERT_EMAIL?.trim() ||
      null,
    language: parseLanguage(
      agent.handoffAlertLanguage ?? process.env.HANDOFF_ALERT_LANGUAGE,
    ),
  };
}

export function normalizeWhatsAppNumber(raw: string): string {
  const digits = raw.replace(/[^\d]/g, "");
  return digits.startsWith("00") ? digits.slice(2) : digits;
}

export function buildWhatsAppChatLink(handle: string | null | undefined): string | null {
  if (!handle?.trim()) return null;
  const digits = normalizeWhatsAppNumber(handle);
  if (digits.length < 6) return null;
  return `https://wa.me/${digits}`;
}

export function buildDashboardConversationLink(sessionId: string): string {
  const base =
    process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "") ??
    process.env.APP_URL?.replace(/\/$/, "") ??
    "";
  const path = `/dashboard/inbox?session=${encodeURIComponent(sessionId)}`;
  return base ? `${base}${path}` : path;
}
