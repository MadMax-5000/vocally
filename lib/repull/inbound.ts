import { Prisma, type RepullAccount } from "@prisma/client";

import { processMessage } from "@/lib/ai/process-message";
import { DEFAULT_ESCALATION_CUSTOMER_MESSAGE } from "@/lib/deploy/escalation-action";
import { prisma } from "@/lib/db/prisma";
import { sendEmail } from "@/lib/email/send";
import { logServerError, logServerWarning } from "@/lib/logger";

import {
  getRepullConversation,
  getRepullProperty,
  getRepullReservation,
  listRepullConversationMessages,
  normalizeRepullProvider,
  sendRepullConversationMessage,
} from "./client";
import {
  repullChannelForProvider,
  repullChannelLabel,
  type RepullOtaChannel,
} from "./channels";
import { buildPropertyContext, buildRepullAiContext, buildReservationContext } from "./context";
import { RepullError } from "./errors";
import { tryConsumeRepullSendSlot } from "./rate-limit";
import type {
  RepullConversation as RepullApiConversation,
  RepullMessage,
  RepullReservationMessageReceivedData,
  RepullWebhookEvent,
} from "./types";
import {
  parseReservationMessageReceived,
  repullMessageKey,
} from "./webhook-payload";

export type RepullInboundResult = {
  status: "replied" | "escalated" | "ignored";
  reason: string;
};

const TERMINAL_SESSION_STATUSES = new Set(["RESOLVED", "ABANDONED"]);
const HUMAN_TAKEOVER_STATUSES = new Set(["HUMAN", "ESCALATED", "CLAIMED"]);
const DUPLICATE_OUTBOUND_WINDOW_MS = 5 * 60 * 1000;

function messageTimestamp(message: Pick<RepullMessage, "sentAt">): number {
  const parsed = Date.parse(message.sentAt);
  return Number.isFinite(parsed) ? parsed : 0;
}

function pickInboundMessage(
  messages: RepullMessage[],
  data: RepullReservationMessageReceivedData,
): RepullMessage | null {
  const byId = messages.find(
    (message) =>
      message.id === data.messageId ||
      (data.externalMessageId && message.externalMessageId === data.externalMessageId),
  );
  if (byId) return byId;

  const newestFirst = [...messages].sort(
    (a, b) => messageTimestamp(b) - messageTimestamp(a),
  );
  return newestFirst.find((message) => message.direction === "inbound") ?? null;
}

function hasRecentIdenticalOutbound(
  messages: RepullMessage[],
  body: string,
): boolean {
  const cutoff = Date.now() - DUPLICATE_OUTBOUND_WINDOW_MS;
  const normalized = body.trim();
  return messages.some((message) => {
    if (message.direction !== "outbound") return false;
    if ((message.body ?? "").trim() !== normalized) return false;
    const ts = messageTimestamp(message);
    return ts > 0 && ts >= cutoff;
  });
}

async function resolveAccount(
  event: RepullWebhookEvent,
  data: RepullReservationMessageReceivedData,
  conversation: RepullApiConversation | null,
): Promise<RepullAccount | null> {
  // Repull uses `booking`, `booking_extranet` and `booking-extranet-login`
  // interchangeably across webhooks, connections and conversations. Try every
  // variant before giving up so a hostname check cannot break message routing.
  const providers = [
    event.account?.provider,
    conversation?.account?.provider,
    data.channel,
    conversation?.platform,
  ]
    .map((value) => (value ? normalizeRepullProvider(value) : null))
    .filter((value): value is string => Boolean(value));
  const uniqueProviders = [...new Set(providers)];

  const externalAccountIds = [
    event.account?.externalAccountId,
    conversation?.account?.externalAccountId,
  ].filter((value): value is string => Boolean(value));
  const uniqueIds = [...new Set(externalAccountIds)];

  for (const provider of uniqueProviders) {
    for (const externalAccountId of uniqueIds) {
      const account = await prisma.repullAccount.findUnique({
        where: {
          provider_externalAccountId: { provider, externalAccountId },
        },
      });
      if (account) return account;
    }
  }

  return null;
}

async function openRepullSession(input: {
  account: RepullAccount;
  channel: RepullOtaChannel;
  conversationId: string;
  conversation: RepullApiConversation | null;
  data: RepullReservationMessageReceivedData;
}): Promise<{
  sessionId: string;
  mapping: {
    id: string;
    propertyContext: string | null;
    session: { id: string; status: string };
  } | null;
}> {
  const { account, channel, conversationId, conversation, data } = input;

  const mapping = await prisma.repullConversation.findUnique({
    where: {
      accountId_conversationId: {
        accountId: account.id,
        conversationId,
      },
    },
    include: { session: { select: { id: true, status: true } } },
  });

  let sessionId: string;
  if (mapping && !TERMINAL_SESSION_STATUSES.has(mapping.session.status)) {
    sessionId = mapping.sessionId;
  } else {
    const created = await prisma.session.create({
      data: {
        orgId: account.orgId,
        agentId: account.agentId,
        channel,
        status: "ACTIVE",
        customerId: `repull:${account.id}:${conversationId}`,
        language: "auto",
      },
      select: { id: true },
    });
    sessionId = created.id;
  }

  const mappingData = {
    reservationId:
      conversation?.reservationId ??
      (typeof data.reservationId === "number" ? String(data.reservationId) : null),
    listingId:
      conversation?.listingId ??
      (typeof data.listingId === "number" ? String(data.listingId) : null),
    guestId: conversation?.guestId ?? null,
    guestName: conversation?.guest?.displayName ?? data.from?.name ?? null,
    externalThreadId: conversation?.externalThreadId ?? data.externalThreadId ?? null,
    lastInboundAt: new Date(),
  };

  if (mapping && mapping.sessionId === sessionId) {
    await prisma.repullConversation.update({
      where: { id: mapping.id },
      data: mappingData,
    });
  } else if (mapping) {
    await prisma.repullConversation.update({
      where: { id: mapping.id },
      data: { ...mappingData, sessionId },
    });
  } else {
    await prisma.repullConversation.create({
      data: {
        accountId: account.id,
        conversationId,
        sessionId,
        ...mappingData,
      },
    });
  }

  await prisma.message.create({
    data: { sessionId, role: "USER", content: data.body.trim() },
  });

  return { sessionId, mapping: mapping ?? null };
}

async function loadPropertyContext(input: {
  mapping: { id: string; propertyContext: string | null } | null;
  sessionId: string;
  listingId: string | null;
  reservationId: string | null;
}): Promise<string | null> {
  const cached =
    input.mapping?.propertyContext ??
    (
      await prisma.repullConversation.findUnique({
        where: { sessionId: input.sessionId },
        select: { propertyContext: true },
      })
    )?.propertyContext ??
    null;

  if (cached) return cached;

  const [property, reservation] = await Promise.all([
    input.listingId
      ? getRepullProperty(input.listingId).catch((err) => {
          logServerWarning("repull_property_context_failed", {
            status: err instanceof RepullError ? err.status ?? 0 : 0,
          });
          return null;
        })
      : Promise.resolve(null),
    input.reservationId
      ? getRepullReservation(input.reservationId).catch((err) => {
          logServerWarning("repull_reservation_context_failed", {
            status: err instanceof RepullError ? err.status ?? 0 : 0,
          });
          return null;
        })
      : Promise.resolve(null),
  ]);

  const context = [
    buildPropertyContext(property),
    buildReservationContext(reservation),
  ]
    .filter((value): value is string => Boolean(value))
    .join("\n\n");

  if (!context) return null;

  await prisma.repullConversation
    .update({
      where: { sessionId: input.sessionId },
      data: { propertyContext: context },
    })
    .catch(() => undefined);

  return context;
}

async function notifyPropertyTeam(input: {
  account: RepullAccount;
  channel: RepullOtaChannel;
  guestName: string | null;
  reason: string;
  guestMessage: string;
}): Promise<void> {
  const settings = await prisma.repullAgentSettings.findUnique({
    where: { agentId: input.account.agentId },
    select: { escalationEmail: true },
  });
  const to = settings?.escalationEmail?.trim();
  if (!to) return;

  try {
    await sendEmail({
      to,
      subject: `${repullChannelLabel(input.channel)} escalation — a guest needs your team`,
      body: [
        "An Anselio AI agent escalated a guest conversation.",
        "",
        `Channel: ${repullChannelLabel(input.channel)}`,
        `Account: ${input.account.displayName ?? input.account.externalAccountId}`,
        `Guest: ${input.guestName ?? "unknown"}`,
        `Reason: ${input.reason}`,
        "",
        "Latest guest message:",
        input.guestMessage.slice(0, 1_500),
        "",
        "Open the Anselio dashboard to review the full conversation and reply.",
      ].join("\n"),
    });
  } catch (err) {
    logServerWarning("repull_escalation_email_failed", {
      error: err instanceof Error ? err.message.slice(0, 120) : "unknown",
    });
  }
}

/**
 * Handles one verified `reservation.message.received` delivery using Anselio's
 * existing session, AI, escalation and messaging layers. The reply is sent
 * through Repull back into the native Airbnb or Booking.com thread.
 */
export async function handleRepullInbound(
  event: RepullWebhookEvent,
): Promise<RepullInboundResult> {
  const data = parseReservationMessageReceived(event);
  if (!data) return { status: "ignored", reason: "invalid_payload" };

  let conversation: RepullApiConversation | null = null;
  try {
    conversation = await getRepullConversation(data.threadId);
  } catch (err) {
    if (err instanceof RepullError && err.status === 404) {
      return { status: "ignored", reason: "conversation_not_found" };
    }
    throw err;
  }

  const account = await resolveAccount(event, data, conversation);
  if (!account) return { status: "ignored", reason: "account_not_found" };

  const channel = repullChannelForProvider(
    account.provider ?? conversation?.platform ?? data.channel,
  );
  if (!channel) return { status: "ignored", reason: "unsupported_channel" };

  const agent = await prisma.agent.findFirst({
    where: { id: account.agentId, orgId: account.orgId },
    select: {
      id: true,
      orgId: true,
      status: true,
      channels: {
        where: { channel },
        select: { enabled: true },
      },
    },
  });

  if (!agent) return { status: "ignored", reason: "agent_not_found" };
  if (agent.status !== "ACTIVE") {
    return { status: "ignored", reason: "agent_inactive" };
  }
  if (!agent.channels[0]?.enabled) {
    return { status: "ignored", reason: "channel_disabled" };
  }

  let messages: RepullMessage[] = [];
  try {
    const payload = await listRepullConversationMessages(data.threadId, {
      limit: 50,
    });
    messages = payload.data ?? [];
  } catch (err) {
    logServerWarning("repull_messages_fetch_failed", {
      status: err instanceof RepullError ? err.status ?? 0 : 0,
    });
  }

  const inbound = pickInboundMessage(messages, data);
  const text = (inbound?.body ?? data.body ?? "").trim();
  if (!text) return { status: "ignored", reason: "no_text_content" };

  const messageKey = `repull:${repullMessageKey(event, data)}`;
  try {
    await prisma.repullMessageDedupe.create({ data: { messageKey } });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      return { status: "ignored", reason: "duplicate_message" };
    }
    throw err;
  }

  let opened: Awaited<ReturnType<typeof openRepullSession>>;
  try {
    opened = await openRepullSession({
      account,
      channel,
      conversationId: data.threadId,
      conversation,
      data: { ...data, body: text },
    });
  } catch (err) {
    await prisma.repullMessageDedupe
      .deleteMany({ where: { messageKey } })
      .catch(() => undefined);
    throw err;
  }

  const { sessionId, mapping } = opened;

  if (HUMAN_TAKEOVER_STATUSES.has(mapping?.session.status ?? "")) {
    return { status: "ignored", reason: "human_takeover" };
  }

  const settings = await prisma.repullAgentSettings.findUnique({
    where: { agentId: account.agentId },
    select: { autoReplyEnabled: true, escalationEmail: true },
  });
  if (settings && !settings.autoReplyEnabled) {
    return { status: "ignored", reason: "auto_reply_disabled" };
  }

  if (!tryConsumeRepullSendSlot(account.id)) {
    await prisma.repullMessageDedupe.deleteMany({ where: { messageKey } });
    throw new RepullError("Repull conversation send rate limit reached", 429);
  }

  const propertyContext = await loadPropertyContext({
    mapping,
    sessionId,
    listingId:
      conversation?.listingId ??
      (typeof data.listingId === "number" ? String(data.listingId) : null),
    reservationId:
      conversation?.reservationId ??
      (typeof data.reservationId === "number" ? String(data.reservationId) : null),
  });

  const extraContext = buildRepullAiContext({
    channel,
    propertyContext,
    reservationContext: null,
  });

  let result: Awaited<ReturnType<typeof processMessage>>;
  try {
    result = await processMessage({
      orgId: account.orgId,
      agentId: account.agentId,
      sessionId,
      message: text,
      channel,
      extraContext,
    });
  } catch (err) {
    await prisma.repullMessageDedupe.deleteMany({ where: { messageKey } });
    throw err;
  }

  const escalated = Boolean(result.escalation?.shouldEscalate);
  const reply = escalated
    ? result.customerFacingMessage?.trim() || DEFAULT_ESCALATION_CUSTOMER_MESSAGE
    : result.botContent.trim();

  if (!reply) {
    logServerWarning("repull_empty_reply_skipped", { sessionId });
    return {
      status: escalated ? "escalated" : "ignored",
      reason: "empty_reply",
    };
  }

  if (hasRecentIdenticalOutbound(messages, reply)) {
    logServerWarning("repull_duplicate_outbound_suppressed", { sessionId });
    return { status: "ignored", reason: "duplicate_outbound" };
  }

  try {
    const sent = await sendRepullConversationMessage(data.threadId, {
      message: reply,
      ...(account.provider === "airbnb"
        ? { account: `airbnb:${account.externalAccountId}` }
        : {}),
      idempotencyKey: `anselio-${messageKey}`,
    });

    if (sent.contentRewritten) {
      logServerWarning("repull_message_content_rewritten", { sessionId });
    }
  } catch (err) {
    await prisma.repullMessageDedupe.deleteMany({ where: { messageKey } });
    logServerError("repull_send_failed", {
      status: err instanceof RepullError ? err.status ?? 0 : 0,
    });
    throw err;
  }

  await prisma.message.create({
    data: { sessionId, role: "BOT", content: reply },
  });
  await prisma.repullConversation.update({
    where: { sessionId },
    data: { lastOutboundAt: new Date() },
  });

  if (escalated) {
    await notifyPropertyTeam({
      account,
      channel,
      guestName: conversation?.guest?.displayName ?? data.from?.name ?? null,
      reason: result.escalation?.reason ?? "Escalated by AI",
      guestMessage: text,
    });
    return { status: "escalated", reason: "escalated" };
  }

  return { status: "replied", reason: "replied" };
}
