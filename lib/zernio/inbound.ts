import type { Channel } from "@prisma/client";

import { processMessage } from "@/lib/ai/process-message";
import { bookSlotFromPicker } from "@/lib/booking/slot-booking";
import { formatBookingBlockAsText } from "@/lib/chat/booking-block";
import { prisma } from "@/lib/db/prisma";
import { logServerError } from "@/lib/logger";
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

function truncate(value: string, max: number): string {
  const trimmed = value.trim();
  if (trimmed.length <= max) return trimmed;
  return `${trimmed.slice(0, max - 1)}…`;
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

  const session = await findOrCreateSession({
    orgId: agent.orgId,
    agentId: agent.id,
    channelType,
    customerId: conversationId,
    customerName: payload.conversation.participantName ?? undefined,
  });

  if (flowSubmission) {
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

  const result = await processMessage({
    orgId: agent.orgId,
    agentId: agent.id,
    sessionId: session.id,
    message: text,
    channel: channelType,
  });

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
}: {
  orgId: string;
  agentId: string;
  channelType: Channel;
  customerId: string;
  customerName?: string;
}) {
  const existing = await prisma.session.findFirst({
    where: {
      orgId,
      agentId,
      channel: channelType,
      customerId,
      status: { in: ["ACTIVE", "WAITING", "BOT"] },
    },
    orderBy: { startedAt: "desc" },
  });
  if (existing) return existing;

  return prisma.session.create({
    data: {
      orgId,
      agentId,
      channel: channelType,
      customerId,
      status: "ACTIVE",
    },
  });
}
