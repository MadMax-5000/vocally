import type {
  RepullConnectSessionCompletedData,
  RepullReservationMessageReceivedData,
  RepullWebhookEvent,
} from "./types";

type RecordValue = Record<string, unknown>;

function asRecord(value: unknown): RecordValue | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as RecordValue)
    : null;
}

function asString(value: unknown): string | null {
  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed === "" ? null : trimmed;
  }
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return null;
}

function asNumber(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string") {
    const parsed = Number.parseInt(value, 10);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

/** Narrows a raw webhook body to the Repull event envelope. */
export function parseRepullWebhookEvent(payload: unknown): RepullWebhookEvent | null {
  const root = asRecord(payload);
  if (!root) return null;

  const event = asString(root.event);
  const eventId = asString(root.eventId);
  if (!event || !eventId) return null;

  const account = asRecord(root.account);

  return {
    event,
    eventId,
    apiVersion: asString(root.apiVersion) ?? undefined,
    timestamp: asString(root.timestamp) ?? new Date().toISOString(),
    account: account
      ? {
          id: asNumber(account.id),
          provider: asString(account.provider),
          externalAccountId: asString(account.externalAccountId),
        }
      : null,
    data: asRecord(root.data) ?? {},
  };
}

export function isReservationMessageReceivedEvent(
  event: RepullWebhookEvent,
): event is RepullWebhookEvent & {
  data: RepullReservationMessageReceivedData;
} {
  return event.event === "reservation.message.received";
}

export function isConnectSessionCompletedEvent(
  event: RepullWebhookEvent,
): event is RepullWebhookEvent & {
  data: RepullConnectSessionCompletedData;
} {
  return event.event === "connect.session.completed";
}

export function parseReservationMessageReceived(
  event: RepullWebhookEvent,
): RepullReservationMessageReceivedData | null {
  const data = event.data;
  const threadId = asString(data.threadId);
  const messageId = asString(data.messageId);
  if (!threadId || !messageId) return null;

  const from = asRecord(data.from);

  return {
    hotelId: asString(data.hotelId),
    reservationId: asNumber(data.reservationId),
    threadId,
    externalThreadId: asString(data.externalThreadId),
    listingId: asNumber(data.listingId),
    channel: asString(data.channel) ?? "airbnb",
    messageId,
    externalMessageId: asString(data.externalMessageId),
    confirmationCode: asString(data.confirmationCode),
    from: from
      ? { type: asString(from.type), name: asString(from.name) }
      : null,
    body: asString(data.body) ?? "",
    sentAt: asString(data.sentAt) ?? new Date().toISOString(),
    direction: "inbound",
    senderType: asString(data.senderType),
    senderName: asString(data.senderName),
    translatedBody: asString(data.translatedBody),
    attachments: Array.isArray(data.attachments) ? data.attachments : [],
  };
}

export function parseConnectSessionCompleted(
  event: RepullWebhookEvent,
): RepullConnectSessionCompletedData | null {
  const data = event.data;
  const sessionId = asString(data.sessionId);
  if (!sessionId) return null;

  const purpose = asString(data.purpose);

  return {
    sessionId,
    state: asString(data.state),
    provider: asString(data.provider),
    externalAccountId: asString(data.externalAccountId),
    connectionId: asNumber(data.connectionId),
    purpose: purpose === "migrate" ? "migrate" : "connect",
    completedAt: asString(data.completedAt),
  };
}

/**
 * Stable dedupe key for a guest message. Prefer the channel's own message id:
 * Repull guarantees it survives retries and backfill.
 */
export function repullMessageKey(
  event: RepullWebhookEvent,
  data: RepullReservationMessageReceivedData,
): string {
  return data.externalMessageId ?? data.messageId ?? event.eventId;
}
