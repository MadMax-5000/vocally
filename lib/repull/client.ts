import { RepullError, repullErrorFromResponse } from "./errors";
import {
  REPULL_API_BASE,
  type RepullConnectSessionResponse,
  type RepullConnectionListResponse,
  type RepullConnectionStatus,
  type RepullConversation,
  type RepullMessageListResponse,
  type RepullProperty,
  type RepullReservation,
  type RepullSendMessageResponse,
  type RepullWebhookSubscription,
} from "./types";

const DEFAULT_TIMEOUT_MS = 20_000;
const MAX_PAGES = 20;

function getApiKey(): string {
  const key = process.env.REPULL_API_KEY?.trim();
  if (!key) {
    throw new RepullError("REPULL_API_KEY is not configured", 500, "missing_api_key");
  }
  return key;
}

type RepullRequestInit = RequestInit & {
  /** Skip the JSON response parse (e.g. 204 responses). */
  expectEmpty?: boolean;
};

async function repullRequest<T>(
  path: string,
  init: RepullRequestInit = {},
): Promise<T> {
  const { expectEmpty, ...requestInit } = init;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT_MS);

  let res: Response;
  try {
    res = await fetch(`${REPULL_API_BASE}${path}`, {
      ...requestInit,
      headers: {
        Authorization: `Bearer ${getApiKey()}`,
        Accept: "application/json",
        "Cache-Control": "no-cache",
        ...(requestInit.body ? { "Content-Type": "application/json" } : {}),
        ...requestInit.headers,
      },
      cache: "no-store",
      signal: controller.signal,
    });
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      throw new RepullError("Repull request timed out", 504, "timeout");
    }
    throw err;
  } finally {
    clearTimeout(timeout);
  }

  const text = await res.text();
  let json: unknown = null;
  if (text) {
    try {
      json = JSON.parse(text) as unknown;
    } catch {
      json = null;
    }
  }

  if (!res.ok) {
    throw repullErrorFromResponse(res.status, json, res.headers);
  }

  if (expectEmpty || res.status === 204) return undefined as T;
  return json as T;
}

/** Map our normalized provider to the Repull Connect path segment. */
export function repullConnectProviderPath(provider: string): string {
  if (provider === "booking_extranet") return "booking-extranet-login";
  return provider;
}

/** Map a Repull webhook/connection provider to the provider we persist. */
export function normalizeRepullProvider(provider: string): string {
  const value = provider.trim().toLowerCase();
  if (value === "booking-extranet-login" || value === "booking_extranet") {
    return "booking_extranet";
  }
  return value;
}

export async function createRepullConnectSession(input: {
  redirectUrl: string;
  state: string;
  allowedProviders: string[];
  accessType?: "read_only" | "full_access" | "messaging";
  locale?: string;
}): Promise<RepullConnectSessionResponse> {
  return repullRequest<RepullConnectSessionResponse>("/v1/connect", {
    method: "POST",
    body: JSON.stringify({
      redirectUrl: input.redirectUrl,
      state: input.state,
      allowedProviders: input.allowedProviders,
      accessType: input.accessType ?? "messaging",
      locale: input.locale,
      mapping: "hosted",
    }),
  });
}

export async function listRepullConnections(): Promise<RepullConnectionStatus[]> {
  const connections: RepullConnectionStatus[] = [];
  let cursor: string | null = null;

  for (let page = 0; page < MAX_PAGES; page += 1) {
    const query = new URLSearchParams();
    query.set("limit", "100");
    if (cursor) query.set("cursor", cursor);

    const payload = await repullRequest<RepullConnectionListResponse>(
      `/v1/connect?${query.toString()}`,
    );
    connections.push(...(payload.data ?? []));

    cursor = payload.pagination?.nextCursor ?? null;
    if (!cursor || !payload.pagination?.hasMore) break;
  }

  return connections;
}

export async function getRepullConnectionStatus(
  provider: string,
): Promise<RepullConnectionStatus> {
  return repullRequest<RepullConnectionStatus>(
    `/v1/connect/${encodeURIComponent(repullConnectProviderPath(provider))}`,
  );
}

export async function disconnectRepullAccount(
  provider: string,
  externalAccountId: string,
): Promise<void> {
  const query = new URLSearchParams({ accountId: externalAccountId });
  await repullRequest<void>(
    `/v1/connect/${encodeURIComponent(repullConnectProviderPath(provider))}?${query.toString()}`,
    { method: "DELETE", expectEmpty: true },
  );
}

export async function getRepullConversation(
  conversationId: string,
): Promise<RepullConversation> {
  return repullRequest<RepullConversation>(
    `/v1/conversations/${encodeURIComponent(conversationId)}`,
  );
}

export async function listRepullConversationMessages(
  conversationId: string,
  options: { limit?: number; cursor?: string } = {},
): Promise<RepullMessageListResponse> {
  const query = new URLSearchParams();
  query.set("limit", String(options.limit ?? 50));
  if (options.cursor) query.set("cursor", options.cursor);

  return repullRequest<RepullMessageListResponse>(
    `/v1/conversations/${encodeURIComponent(conversationId)}/messages?${query.toString()}`,
  );
}

export async function sendRepullConversationMessage(
  conversationId: string,
  input: { message: string; account?: string; idempotencyKey?: string },
): Promise<RepullSendMessageResponse> {
  const headers: Record<string, string> = {};
  if (input.idempotencyKey) headers["Idempotency-Key"] = input.idempotencyKey;

  return repullRequest<RepullSendMessageResponse>(
    `/v1/conversations/${encodeURIComponent(conversationId)}/messages`,
    {
      method: "POST",
      headers,
      body: JSON.stringify({
        message: input.message,
        ...(input.account ? { account: input.account } : {}),
      }),
    },
  );
}

export async function getRepullProperty(
  propertyId: string,
): Promise<RepullProperty> {
  return repullRequest<RepullProperty>(
    `/v1/properties/${encodeURIComponent(propertyId)}`,
  );
}

export async function getRepullReservation(
  reservationId: string,
): Promise<RepullReservation> {
  return repullRequest<RepullReservation>(
    `/v1/reservations/${encodeURIComponent(reservationId)}`,
  );
}

export async function createRepullWebhook(input: {
  url: string;
  events: string[];
  description?: string;
}): Promise<RepullWebhookSubscription> {
  return repullRequest<RepullWebhookSubscription>("/v1/webhooks", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function listRepullWebhooks(): Promise<RepullWebhookSubscription[]> {
  const payload = await repullRequest<{
    data?: RepullWebhookSubscription[];
  }>("/v1/webhooks");
  return payload.data ?? [];
}

export async function deleteRepullWebhook(webhookId: string): Promise<void> {
  await repullRequest<void>(`/v1/webhooks/${encodeURIComponent(webhookId)}`, {
    method: "DELETE",
    expectEmpty: true,
  });
}

export async function rotateRepullWebhookSecret(
  webhookId: string,
): Promise<RepullWebhookSubscription> {
  return repullRequest<RepullWebhookSubscription>(
    `/v1/webhooks/${encodeURIComponent(webhookId)}/rotate-secret`,
    { method: "POST" },
  );
}
