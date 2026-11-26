import type { Channel } from "@prisma/client";

import {
  deliverAlert,
  formatHandoffAlert,
  resolveAlertSettings,
  wasRecentlyAlerted,
} from "@/lib/alerts";
import { processMessage } from "@/lib/ai/process-message";
import { bookSlotFromPicker } from "@/lib/booking/slot-booking";
import { formatBookingBlockAsText } from "@/lib/chat/booking-block";
import { prisma } from "@/lib/db/prisma";
import { logServerError, logServerWarning } from "@/lib/logger";
import {
  sendZernioMessage,
  sendZernioWhatsAppFlowMessage,
} from "@/lib/zernio/client";
import type { ZernioPlatform, ZernioWebhookPayload } from "@/lib/zernio/types";
import {
  BOOKING_FLOW_SCREEN,
  parseZernioFlowSubmission,
  readZernioBookingFlowId,
  type WhatsAppFlowSubmission,
} from "@/lib/zernio/whatsapp/booking-flow";

const PLATFORM_TO_CHANNEL: Partial<Record<ZernioPlatform, Channel>> = {
  instagram: "INSTAGRAM",
  facebook: "MESSENGER",
  whatsapp: "WHATSAPP",
};

/** WhatsApp caps interactive body text at 1024 characters. */
const MAX_FLOW_BODY = 1024;

/** Statuses where a human owns the conversation and the bot must stay silent. */
const HUMAN_OWNED_STATUSES = ["HUMAN", "ESCALATED"] as const;

/**
 * After a day without resolution the bot resumes on a fresh session instead of
 * staying muted forever (staff often reply from the WhatsApp app, not the inbox).
 */
const HANDOFF_IDLE_RESET_MS = 24 * 60 * 60 * 1000;

function truncate(value: string, max: number): string {
  const trimmed = value.trim();
  if (trimmed.length <= max) return trimmed;
  return `${trimmed.slice(0, max - 1)}…`;
}

function resolveCustomerHandle(payload: ZernioWebhookPayload): string | null {
  const { conversation, message } = payload;
  const platform = message.platform;
  const candidates = [
    conversation.participantId,
    conversation.participantUsername,
    message.sender.username,
    message.sender.id,
  ]
    .map((value) => value?.trim())
    .filter((value): value is string => Boolean(value));

  if (platform === "whatsapp") {
    // Prefer a value that looks like a phone number so the wa.me deep link works.
    const phone = candidates.find(
      (value) => value.replace(/[^\d]/g, "").length >= 8,
    );
    return phone ?? candidates[0] ?? null;
  }

  return candidates[0] ?? null;
}

export async function handleZernioInbound(payload: ZernioWebhookPayload) {
  if (payload.event !== "message.received") return;
  if (payload.message.direction !== "incoming") return;

  const accountId = payload.account.id;
  const conversationId = payload.conversation.id;
  const platform = payload.message.platform;
  const channelType = PLATFORM_TO_CHANNEL[platform];
  if (!channelType) return;

  // A WhatsApp Flow submission arrives as an nfm_reply with no message text.
  const flowSubmission = parseZernioFlowSubmission(payload.metadata);
  const text = payload.message.text;

  if (!text && !flowSubmission) return;

  const channel = await prisma.zernioChannel.findUnique({
    where: { accountId },
    include: {
      agent: {
        select: {
          id: true,
          orgId: true,
          handoffAlertWhatsapp: true,
          handoffAlertEmail: true,
          handoffAlertLanguage: true,
          channels: { select: { channel: true, enabled: true } },
        },
      },
    },
  });
  if (!channel) return;

  const { agent } = channel;
  const agentChannel = agent.channels.find(
    (c) => (c.channel as string) === (channelType as string),
  );
  if (!agentChannel?.enabled) return;

  const customerHandle = resolveCustomerHandle(payload);

  const session = await findOrCreateSession({
    orgId: agent.orgId,
    agentId: agent.id,
    channelType,
    customerId: conversationId,
    customerName: payload.conversation.participantName ?? undefined,
    customerHandle,
  });

  const humanOwned = (HUMAN_OWNED_STATUSES as readonly string[]).includes(
    session.status,
  );

  if (flowSubmission) {
    if (humanOwned) {
      await storeUserMessage(session.id, `[flow submission] ${JSON.stringify(flowSubmission)}`);
      return;
    }
    await handleFlowSubmission({
      orgId: agent.orgId,
      agentId: agent.id,
      sessionId: session.id,
      conversationId,
      accountId,
      submission: flowSubmission,
    });
    return;
  }

  if (!text) return;

  const recentDuplicate = await prisma.message.findFirst({
    where: {
      sessionId: session.id,
      role: "USER",
      content: text,
      createdAt: { gte: new Date(Date.now() - 60_000) },
    },
  });
  if (recentDuplicate) return;

  await prisma.message.create({
    data: {
      sessionId: session.id,
      role: "USER",
      content: text,
    },
  });

  // Human owns this thread (or it was escalated): keep the transcript current,
  // stay silent, and re-ping the owner at most once every 15 minutes.
  if (humanOwned) {
    if (!(await wasRecentlyAlerted(session.id))) {
      const settings = resolveAlertSettings(agent);
      const alert = formatHandoffAlert({
        channel: channelType,
        handle: customerHandle,
        reason: session.escalatedReason ?? "waiting_for_human",
        lastMessage: text,
        sessionId: session.id,
        language: settings.language,
      });
      await deliverAlert({
        orgId: agent.orgId,
        agentId: agent.id,
        sessionId: session.id,
        kind: "handoff",
        settings,
        ...alert,
      });
    }
    return;
  }

  let result: Awaited<ReturnType<typeof processMessage>>;
  try {
    result = await processMessage({
      orgId: agent.orgId,
      agentId: agent.id,
      sessionId: session.id,
      message: text,
      channel: channelType,
    });
  } catch (err) {
    logServerError("zernio_process_message_failed", {
      platform,
      error: err instanceof Error ? err.message : String(err),
    });
    await prisma.message.create({
      data: {
        sessionId: session.id,
        role: "BOT",
        content: "I'm sorry, I'm having trouble processing your request right now.",
      },
    });
    return;
  }

  if (result.escalation) {
    await handleEscalation({
      orgId: agent.orgId,
      agentId: agent.id,
      sessionId: session.id,
      conversationId,
      accountId,
      platform,
      channelType,
      customerHandle,
      guestMessage:
        [result.botContent, result.customerFacingMessage]
          .filter((part): part is string => Boolean(part?.trim()))
          .join("\n\n") || result.customerFacingMessage || "",
      reason: result.escalation.trigger ?? "user_requested",
      settings: resolveAlertSettings(agent),
    });
    return;
  }

  await prisma.message.create({
    data: {
      sessionId: session.id,
      role: "BOT",
      content: result.botContent,
    },
  });

  const flowBlock = result.bookingPickerBlock;
  const flowId = flowBlock ? readZernioBookingFlowId() : null;

  if (flowBlock && flowId) {
    try {
      await sendZernioWhatsAppFlowMessage(conversationId, accountId, {
        flowId,
        flowToken: flowBlock.blockId,
        flowCta: "Choose a time",
        body: truncate(result.botContent || "Pick a time that works for you.", MAX_FLOW_BODY),
        screen: BOOKING_FLOW_SCREEN,
      });
      return;
    } catch {
      // A rejected Flow (unpublished, window closed) must not hide the times.
      logServerError("zernio_whatsapp_flow_send_failed", { platform: "whatsapp" });
    }
  }

  try {
    await sendZernioMessage(conversationId, accountId, result.botContent);

    if (flowBlock) {
      await sendZernioMessage(
        conversationId,
        accountId,
        `Available times:\n${formatBookingBlockAsText(
          flowBlock,
        )}\n\nReply with the time that works for you.`,
      );
    }
  } catch {
    logServerError("zernio_send_failed", { platform });
  }
}

async function storeUserMessage(sessionId: string, content: string) {
  await prisma.message.create({
    data: { sessionId, role: "USER", content },
  });
}

async function handleEscalation(params: {
  orgId: string;
  agentId: string;
  sessionId: string;
  conversationId: string;
  accountId: string;
  platform: ZernioPlatform;
  channelType: Channel;
  customerHandle: string | null;
  guestMessage: string;
  reason: string;
  settings: ReturnType<typeof resolveAlertSettings>;
}) {
  const { sessionId, conversationId, accountId, platform, channelType } = params;

  if (params.guestMessage.trim()) {
    await prisma.message.create({
      data: { sessionId, role: "BOT", content: params.guestMessage },
    });
    try {
      await sendZernioMessage(conversationId, accountId, params.guestMessage);
    } catch {
      logServerError("zernio_escalation_message_failed", { platform });
    }
  }

  await prisma.message.create({
    data: {
      sessionId,
      role: "SYSTEM",
      content: `Handoff triggered (${params.reason}). AI paused; owner notified.`,
    },
  });

  if (await wasRecentlyAlerted(sessionId)) return;

  const alert = formatHandoffAlert({
    channel: channelType,
    handle: params.customerHandle,
    reason: params.reason,
    lastMessage: params.guestMessage || null,
    sessionId,
    language: params.settings.language,
  });

  await deliverAlert({
    orgId: params.orgId,
    agentId: params.agentId,
    sessionId,
    kind: "handoff",
    settings: params.settings,
    ...alert,
  });

  logServerWarning("zernio_handoff_completed", {
    platform,
    channel: channelType,
  });
}

async function handleFlowSubmission(params: {
  orgId: string;
  agentId: string;
  sessionId: string;
  conversationId: string;
  accountId: string;
  submission: WhatsAppFlowSubmission;
}): Promise<void> {
  const { orgId, agentId, sessionId, conversationId, accountId, submission } =
    params;

  const booked = await bookSlotFromPicker({
    orgId,
    agentId,
    sessionId,
    date: submission.date,
    time: submission.time,
  });

  if (!booked.ok) {
    await prisma.message.create({
      data: { sessionId, role: "BOT", content: booked.error },
    });
    await sendZernioMessage(conversationId, accountId, booked.error);
    return;
  }

  const summary = `Appointment booked for ${booked.formatted}.`;

  // Zernio may redeliver a webhook; booking is idempotent, the reply is not.
  const alreadyHandled = await prisma.message.findFirst({
    where: { sessionId, role: "USER", content: summary },
    select: { id: true },
  });
  if (alreadyHandled) return;

  await prisma.message.create({
    data: { sessionId, role: "USER", content: summary },
  });

  const { botContent } = await processMessage({
    orgId,
    agentId,
    sessionId,
    message: summary,
  });

  await prisma.message.create({
    data: { sessionId, role: "BOT", content: botContent },
  });

  try {
    await sendZernioMessage(conversationId, accountId, botContent);
  } catch {
    logServerError("zernio_send_failed", { platform: "whatsapp" });
  }
}

async function findOrCreateSession({
  orgId,
  agentId,
  channelType,
  customerId,
  customerName,
  customerHandle,
}: {
  orgId: string;
  agentId: string;
  channelType: Channel;
  customerId: string;
  customerName?: string;
  customerHandle: string | null;
}) {
  const existing = await prisma.session.findFirst({
    where: {
      orgId,
      agentId,
      channel: channelType,
      customerId,
      status: {
        in: ["ACTIVE", "WAITING", "BOT", "HUMAN", "ESCALATED"],
      },
    },
    orderBy: { startedAt: "desc" },
  });
  if (existing) {
    const humanOwned = (HUMAN_OWNED_STATUSES as readonly string[]).includes(
      existing.status,
    );
    const handoffStartedAt =
      existing.status === "ESCALATED" ? existing.escalatedAt : existing.claimedAt;
    const handoffExpired =
      humanOwned &&
      (!handoffStartedAt ||
        Date.now() - handoffStartedAt.getTime() > HANDOFF_IDLE_RESET_MS);

    if (!handoffExpired) {
      if (customerHandle && existing.customerHandle !== customerHandle) {
        await prisma.session.update({
          where: { id: existing.id },
          data: { customerHandle },
        });
      }
      return existing;
    }
  }

  return prisma.session.create({
    data: {
      orgId,
      agentId,
      channel: channelType,
      customerId,
      customerHandle,
      status: "ACTIVE",
    },
  });
}
