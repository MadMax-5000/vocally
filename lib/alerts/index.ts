import type { AlertLanguage } from "@/lib/alerts/config";
import {
  buildDashboardConversationLink,
  buildWhatsAppChatLink,
  type ResolvedAlertSettings,
} from "@/lib/alerts/config";
import { sendAlertEmail } from "@/lib/alerts/email";
import { alertCopy, REASON_LABELS } from "@/lib/alerts/copy";
import { sendWhatsAppAlert } from "@/lib/alerts/whatsapp";
import { prisma } from "@/lib/db/prisma";
import { logServerWarning } from "@/lib/logger";

export { resolveAlertSettings } from "@/lib/alerts/config";
export type { AlertLanguage, ResolvedAlertSettings } from "@/lib/alerts/config";

export type AlertKind = "handoff" | "booking";

type AlertPayload = {
  orgId: string;
  agentId: string;
  sessionId?: string | null;
  kind: AlertKind;
  settings: ResolvedAlertSettings;
  whatsappBody: string;
  whatsappParams: [string, string, string, string];
  emailSubject: string;
  emailLines: string[];
};

async function recordDelivery(
  payload: Pick<AlertPayload, "orgId" | "sessionId" | "kind">,
  channel: string,
  status: "sent" | "failed",
  detail: { providerId?: string; error?: string },
): Promise<void> {
  try {
    await prisma.alertDelivery.create({
      data: {
        orgId: payload.orgId,
        sessionId: payload.sessionId ?? null,
        kind: payload.kind,
        channel,
        status,
        providerId: detail.providerId ?? null,
        error: detail.error ? detail.error.slice(0, 2000) : null,
      },
    });
  } catch (err) {
    logServerWarning("alert_delivery_record_failed", {
      channel,
      error: err instanceof Error ? err.message : String(err),
    });
  }
}

/**
 * Sends the owner notification on every configured channel in parallel and
 * records the outcome. Never throws: an alert failure must not break the
 * customer conversation.
 */
export async function deliverAlert(payload: AlertPayload): Promise<void> {
  const tasks: Promise<void>[] = [];

  if (payload.settings.whatsapp) {
    tasks.push(
      sendWhatsAppAlert({
        to: payload.settings.whatsapp,
        body: payload.whatsappBody,
        language: payload.settings.language,
        templateParams: payload.whatsappParams,
      }).then(
        async (res) => {
          await recordDelivery(payload, "whatsapp", "sent", {
            providerId: res.messageId,
          });
        },
        async (err) => {
          await recordDelivery(payload, "whatsapp", "failed", {
            error: err instanceof Error ? err.message : String(err),
          });
          logServerWarning("handoff_whatsapp_alert_failed", {
            kind: payload.kind,
          });
        },
      ),
    );
  }

  if (payload.settings.email) {
    tasks.push(
      sendAlertEmail({
        to: payload.settings.email,
        subject: payload.emailSubject,
        lines: payload.emailLines,
      }).then(
        async (res) => {
          await recordDelivery(payload, "email", "sent", {
            providerId: res.messageId,
          });
        },
        async (err) => {
          await recordDelivery(payload, "email", "failed", {
            error: err instanceof Error ? err.message : String(err),
          });
          logServerWarning("handoff_email_alert_failed", {
            kind: payload.kind,
          });
        },
      ),
    );
  }

  if (tasks.length === 0) {
    logServerWarning("handoff_alert_skipped", {
      kind: payload.kind,
      reason: "no_owner_channel_configured",
    });
    return;
  }

  await Promise.allSettled(tasks);
}

/** True when we already alerted the owner for this session recently. */
export async function wasRecentlyAlerted(
  sessionId: string,
  minutes = 15,
  kind: AlertKind = "handoff",
): Promise<boolean> {
  const since = new Date(Date.now() - minutes * 60_000);
  const existing = await prisma.alertDelivery.findFirst({
    where: {
      sessionId,
      kind,
      status: "sent",
      createdAt: { gte: since },
    },
    select: { id: true },
  });
  return Boolean(existing);
}

export function formatHandoffAlert(input: {
  channel: string;
  handle: string | null;
  reason: string | null;
  lastMessage: string | null;
  sessionId: string;
  language?: AlertLanguage;
}): {
  whatsappBody: string;
  whatsappParams: [string, string, string, string];
  emailSubject: string;
  emailLines: string[];
} {
  const language = input.language ?? "fr";
  const copy = alertCopy(language);
  const channelLabel = input.channel.toLowerCase();
  const reasonLabel =
    (input.reason && REASON_LABELS[language][input.reason]) ||
    input.reason ||
    REASON_LABELS[language].waiting_for_human;
  const chatLink = buildWhatsAppChatLink(input.handle);
  const dashboardLink = buildDashboardConversationLink(input.sessionId);
  const guest = input.handle?.trim() || "—";
  const snippet = input.lastMessage?.trim() || "—";

  const whatsappBody = [
    copy.handoffTitle,
    "",
    `${input.channel} · ${guest}`,
    `${copy.reasonLabel}: ${reasonLabel}`,
    `“${snippet.slice(0, 300)}”`,
    "",
    chatLink
      ? `${copy.replyHere} → ${chatLink}`
      : `${copy.openChat} → ${dashboardLink}`,
  ].join("\n");

  const emailLines = [
    copy.emailIntro,
    "",
    `${copy.emailChannel}: ${input.channel}`,
    `${copy.emailGuest}: ${guest}`,
    `${copy.emailReason}: ${reasonLabel}`,
    "",
    `${copy.emailLastMessages}:`,
    snippet,
    "",
    chatLink ? `${copy.emailWhatsapp}: ${chatLink}` : null,
    `${copy.emailDashboard}: ${dashboardLink}`,
    "",
    copy.emailFooter,
  ].filter((line): line is string => line !== null);

  return {
    whatsappBody,
    whatsappParams: [
      guest,
      reasonLabel,
      snippet.slice(0, 300),
      chatLink ?? dashboardLink,
    ],
    emailSubject: `${copy.handoffTitle} — ${guest}`,
    emailLines,
  };
}

export function formatBookingAlert(input: {
  reference: string;
  guestName: string;
  guestPhone: string | null;
  checkInLabel: string;
  checkOutLabel: string;
  nights: number;
  adults: number;
  children: number;
  roomType: string | null;
  notes: string | null;
  sessionId: string | null;
  language?: AlertLanguage;
}): {
  whatsappBody: string;
  whatsappParams: [string, string, string, string];
  emailSubject: string;
  emailLines: string[];
} {
  const copy = alertCopy(input.language ?? "fr");
  const guest = `${input.guestName}${input.guestPhone ? ` · ${input.guestPhone}` : ""}`;
  const guests =
    copy.adult(input.adults) +
    (input.children > 0 ? `, ${copy.child(input.children)}` : "");
  const chatLink = buildWhatsAppChatLink(input.guestPhone);
  const dashboardLink = input.sessionId
    ? buildDashboardConversationLink(input.sessionId)
    : null;

  const whatsappBody = [
    copy.bookingTitle(input.reference),
    "",
    `${copy.bookingGuest}: ${guest}`,
    `${input.checkInLabel} → ${input.checkOutLabel} (${copy.night(input.nights)})`,
    `${copy.bookingGuests}: ${guests}`,
    input.roomType ? `${copy.bookingRoom}: ${input.roomType}` : null,
    chatLink ? `${copy.replyHere} → ${chatLink}` : null,
    "",
    copy.bookingRequestNote,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  const emailLines = [
    copy.bookingEmailIntro(input.reference),
    "",
    `${copy.bookingGuest}: ${input.guestName}`,
    input.guestPhone ? `${copy.bookingEmailPhone}: ${input.guestPhone}` : null,
    `${copy.bookingEmailCheckIn}: ${input.checkInLabel}`,
    `${copy.bookingEmailCheckOut}: ${input.checkOutLabel} (${copy.night(input.nights)})`,
    `${copy.bookingGuests}: ${guests}`,
    input.roomType ? `${copy.bookingRoom}: ${input.roomType}` : null,
    input.notes ? `${copy.bookingEmailNotes}: ${input.notes}` : null,
    "",
    copy.bookingEmailFooter,
    chatLink ? `${copy.emailWhatsapp}: ${chatLink}` : null,
    dashboardLink ? `${copy.emailDashboard}: ${dashboardLink}` : null,
  ].filter((line): line is string => line !== null);

  return {
    whatsappBody,
    whatsappParams: [
      input.reference,
      `${input.guestName}${input.guestPhone ? ` (${input.guestPhone})` : ""}`,
      `${input.checkInLabel} → ${input.checkOutLabel}, ${guests}`,
      chatLink ?? dashboardLink ?? "—",
    ],
    emailSubject: copy.bookingTitle(input.reference),
    emailLines,
  };
}
