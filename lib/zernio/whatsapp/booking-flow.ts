import {
  sendZernioWhatsAppFlowMessage,
  type ZernioWhatsAppFlowMessage,
} from "@/lib/zernio/client";

/**
 * WhatsApp-side counterpart of the web-chat time-slot picker.
 *
 * The Flow is created once on the WhatsApp account with Zernio
 * (`POST /v1/whatsapp/flows`, upload JSON, publish), then sent inside the
 * conversation as an `interactive` message of type `flow`.
 */
export const ZERNIO_BOOKING_FLOW_ID_ENV = "ZERNIO_WHATSAPP_BOOKING_FLOW_ID";

/** First screen id in `booking-flow.json`. */
export const BOOKING_FLOW_SCREEN = "BOOKING";

const MAX_FLOW_BODY = 1024;

export function readZernioBookingFlowId(): string | null {
  const value = process.env[ZERNIO_BOOKING_FLOW_ID_ENV]?.trim();
  return value || null;
}

export type WhatsAppFlowSubmission = {
  flowToken: string | null;
  date: string;
  time: string;
};

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^([01]\d|2[0-3]):([0-5]\d)$/;
const AM_PM_RE = /^(\d{1,2}):([0-5]\d)\s*([ap])\.?m\.?$/i;

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function parseJsonObject(value: unknown): Record<string, unknown> | null {
  if (typeof value === "string") {
    try {
      return asRecord(JSON.parse(value));
    } catch {
      return null;
    }
  }
  return asRecord(value);
}

/**
 * Zernio exposes the submission as `metadata.flowResponseData` (object or
 * stringified) and `metadata.flowResponseJson` (Meta's stringified
 * `nfm_reply.response_json`). Accept either, plus a nested Meta envelope.
 */
function unwrapFlowFields(raw: Record<string, unknown>): Record<string, unknown> {
  const interactive = asRecord(raw.interactive);
  const nfmReply = interactive
    ? asRecord(interactive.nfm_reply) ?? asRecord(interactive.nfmReply)
    : asRecord(raw.nfm_reply);

  if (!nfmReply) return raw;

  const nested = parseJsonObject(nfmReply.response_json ?? nfmReply.responseJson);
  return nested ?? nfmReply;
}

function pickString(
  fields: Record<string, unknown>,
  keys: string[],
): string | null {
  for (const key of keys) {
    const value = fields[key];
    if (typeof value === "string" && value.trim()) return value.trim();
    if (typeof value === "number") return String(value);
  }
  return null;
}

/** Accepts `15:30`, `3:30 PM`, or `3:30PM` and normalises to 24-hour `HH:MM`. */
export function normalizeFlowTime(value: string | null): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (TIME_RE.test(trimmed)) return trimmed;

  const match = AM_PM_RE.exec(trimmed);
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  const isPm = match[3].toLowerCase() === "p";
  if (hours < 1 || hours > 12) return null;
  const normalized = (hours % 12) + (isPm ? 12 : 0);
  return `${String(normalized).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

/**
 * Reads a booking submission from the webhook metadata. Returns `null` for any
 * other message (button taps, unrelated flows, address captures).
 */
export function parseZernioFlowSubmission(
  metadata: Record<string, unknown> | null | undefined,
): WhatsAppFlowSubmission | null {
  if (!metadata) return null;

  const raw =
    parseJsonObject(metadata.flowResponseData) ??
    parseJsonObject(metadata.flowResponseJson);
  if (!raw) return null;

  const fields = unwrapFlowFields(raw);
  const date = pickString(fields, ["appointment_date", "booking_date", "date"]);
  const time = normalizeFlowTime(
    pickString(fields, ["appointment_time", "booking_time", "time"]),
  );

  if (!date || !DATE_RE.test(date) || !time) return null;

  return {
    flowToken: pickString(fields, ["flow_token", "flowToken"]),
    date,
    time,
  };
}

function truncate(value: string, max: number): string {
  const trimmed = value.trim();
  if (!trimmed) return "Pick a time that works for you.";
  return trimmed.length > max ? `${trimmed.slice(0, max - 1)}…` : trimmed;
}

/**
 * Sends the booking Flow inside an open conversation. The flow token is the
 * picker block id, so submissions can be correlated with the block.
 */
export async function sendZernioBookingFlow(input: {
  conversationId: string;
  accountId: string;
  flowToken: string;
  body: string;
}): Promise<{ messageSid: string } | null> {
  const flowId = readZernioBookingFlowId();
  if (!flowId) return null;

  const message: ZernioWhatsAppFlowMessage = {
    flowId,
    flowToken: input.flowToken,
    flowCta: "Choose a time",
    body: truncate(input.body, MAX_FLOW_BODY),
    screen: BOOKING_FLOW_SCREEN,
  };

  await sendZernioWhatsAppFlowMessage(
    input.conversationId,
    input.accountId,
    message,
  );

  return { messageSid: input.flowToken };
}
