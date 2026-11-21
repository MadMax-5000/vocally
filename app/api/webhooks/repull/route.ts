import { Prisma } from "@prisma/client";
import { NextRequest } from "next/server";

import { prisma } from "@/lib/db/prisma";
import { logServerError, logServerWarning } from "@/lib/logger";
import {
  handleRepullAccountDisconnectedEvent,
  handleRepullConnectCompletedEvent,
  markRepullConnectSessionAbandoned,
} from "@/lib/repull/connect";
import { RepullError } from "@/lib/repull/errors";
import { handleRepullInbound } from "@/lib/repull/inbound";
import { verifyRepullSignature } from "@/lib/repull/signature";
import { parseRepullWebhookEvent } from "@/lib/repull/webhook-payload";
import {
  getRepullWebhookSecret,
  markRepullWebhookDeliveryError,
} from "@/lib/repull/webhook-config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return new Response("OK", { status: 200 });
}

export async function POST(req: NextRequest) {
  const rawBody = await req.text();

  const secret = await getRepullWebhookSecret();
  if (!secret) {
    logServerError("repull_webhook_secret_missing", {});
    return new Response("Webhook not configured", { status: 503 });
  }

  const verification = verifyRepullSignature({
    header: req.headers.get("x-repull-signature"),
    rawBody,
    secret,
  });
  if (!verification.ok) {
    logServerWarning("repull_webhook_unauthorized", { reason: verification.reason });
    return new Response("Unauthorized", { status: 401 });
  }

  let payload: unknown;
  try {
    payload = JSON.parse(rawBody) as unknown;
  } catch {
    return new Response("Invalid JSON", { status: 400 });
  }

  const event = parseRepullWebhookEvent(payload);
  if (!event) {
    return new Response("Invalid event", { status: 400 });
  }

  try {
    await prisma.repullEventDedupe.create({
      data: { eventId: event.eventId, eventType: event.event },
    });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      return new Response("Duplicate", { status: 200 });
    }
    throw err;
  }

  try {
    switch (event.event) {
      case "reservation.message.received":
        await handleRepullInbound(event);
        break;
      case "connect.session.completed":
        await handleRepullConnectCompletedEvent(event);
        break;
      case "connect.session.abandoned":
        await markRepullConnectSessionAbandoned(event);
        break;
      case "account.disconnected":
        await handleRepullAccountDisconnectedEvent(event);
        break;
      default:
        break;
    }

    return new Response("OK", { status: 200 });
  } catch (err) {
    // Allow Repull to retry: drop the event dedupe so the next delivery is processed.
    await prisma.repullEventDedupe
      .deleteMany({ where: { eventId: event.eventId } })
      .catch(() => undefined);

    if (err instanceof RepullError && err.status === 429) {
      const retryAfter = err.retryAfter && err.retryAfter > 0 ? err.retryAfter : 60;
      return new Response("Rate limited", {
        status: 429,
        headers: { "Retry-After": String(retryAfter) },
      });
    }

    const message = err instanceof Error ? err.message.slice(0, 160) : "unknown";
    logServerError("repull_webhook_failed", {
      event: event.event,
      status: err instanceof RepullError ? err.status ?? 0 : 0,
    });
    await markRepullWebhookDeliveryError(`${event.event}: ${message}`);

    return new Response("Processing failed", { status: 500 });
  }
}
