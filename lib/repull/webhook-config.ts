import { getAppOrigin } from "@/lib/app-url";
import { decryptToken, encryptToken } from "@/lib/crypto/token-encryption";
import { prisma } from "@/lib/db/prisma";
import { logServerError, logServerWarning } from "@/lib/logger";

import {
  createRepullWebhook,
  listRepullWebhooks,
  rotateRepullWebhookSecret,
} from "./client";
import { RepullError } from "./errors";

export const REPULL_WEBHOOK_EVENTS = [
  "reservation.message.received",
  "connect.session.completed",
  "connect.session.abandoned",
  "account.created",
  "account.disconnected",
  "conversation.message.status_changed",
] as const;

const CONFIG_ID = "default";

/** `REPULL_WEBHOOK_SECRET` is an optional override for local development. */
export function getEnvRepullWebhookSecret(): string | null {
  const value = process.env.REPULL_WEBHOOK_SECRET?.trim();
  return value ? value : null;
}

export function getRepullWebhookUrl(): string {
  return `${getAppOrigin()}/api/webhooks/repull`;
}

/** Reads the signing secret from the environment or the encrypted config row. */
export async function getRepullWebhookSecret(): Promise<string | null> {
  const envSecret = getEnvRepullWebhookSecret();
  if (envSecret) return envSecret;

  const row = await prisma.repullWebhookConfig.findUnique({
    where: { id: CONFIG_ID },
    select: { secretEnc: true },
  });
  if (!row?.secretEnc) return null;

  try {
    return decryptToken(row.secretEnc);
  } catch (err) {
    logServerError("repull_webhook_secret_unreadable", {
      error: err instanceof Error ? err.message.slice(0, 120) : "unknown",
    });
    return null;
  }
}

let registrationPromise: Promise<string> | null = null;

/**
 * Ensures the Repull workspace has a webhook endpoint pointed at this app and
 * returns its signing secret. The secret is captured once (create or rotate)
 * and stored encrypted; it is never readable from the Repull API again.
 */
export async function ensureRepullWebhook(): Promise<string> {
  const envSecret = getEnvRepullWebhookSecret();
  if (envSecret) return envSecret;

  const existing = await getRepullWebhookSecret();
  if (existing) return existing;

  if (!registrationPromise) {
    registrationPromise = registerWebhook().finally(() => {
      registrationPromise = null;
    });
  }
  return registrationPromise;
}

async function registerWebhook(): Promise<string> {
  const url = getRepullWebhookUrl();

  try {
    const subscriptions = await listRepullWebhooks();
    const match = subscriptions.find((subscription) => subscription.url === url);

    // Reuse the endpoint if it already exists; rotating is the only way to
    // recover a signing secret because Repull masks it after creation.
    const subscription = match
      ? await rotateRepullWebhookSecret(match.id)
      : await createRepullWebhook({
          url,
          events: [...REPULL_WEBHOOK_EVENTS],
          description: "Anselio OTA guest messaging",
        });

    const secret = subscription.secret?.trim();
    if (!secret) {
      throw new RepullError(
        "Repull did not return a webhook signing secret",
        502,
        "missing_webhook_secret",
      );
    }

    await prisma.repullWebhookConfig.upsert({
      where: { id: CONFIG_ID },
      create: {
        id: CONFIG_ID,
        webhookId: subscription.id,
        secretEnc: encryptToken(secret),
        registeredAt: new Date(),
      },
      update: {
        webhookId: subscription.id,
        secretEnc: encryptToken(secret),
        registeredAt: new Date(),
        lastError: null,
        lastErrorAt: null,
      },
    });

    return secret;
  } catch (err) {
    const message = err instanceof Error ? err.message.slice(0, 200) : "unknown";
    logServerError("repull_webhook_registration_failed", { error: message });

    await prisma.repullWebhookConfig
      .upsert({
        where: { id: CONFIG_ID },
        create: {
          id: CONFIG_ID,
          lastError: message,
          lastErrorAt: new Date(),
        },
        update: { lastError: message, lastErrorAt: new Date() },
      })
      .catch(() => undefined);

    throw err;
  }
}

export async function markRepullWebhookDeliveryError(message: string): Promise<void> {
  await prisma.repullWebhookConfig
    .upsert({
      where: { id: CONFIG_ID },
      create: { id: CONFIG_ID, lastError: message, lastErrorAt: new Date() },
      update: { lastError: message, lastErrorAt: new Date() },
    })
    .catch(() => undefined);
  logServerWarning("repull_webhook_delivery_error", { message });
}
