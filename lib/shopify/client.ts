import { logServerWarning } from "@/lib/logger";

import {
  forceRefreshShopifyAccessToken,
  getShopifyAccessToken,
  type ShopifyStoreAuthFields,
} from "./auth";
import { getShopifyApiVersion, shopifyGraphqlUrl } from "./constants";
import { ShopifyError, isShopifyAuthError } from "./errors";
import {
  shopifyRateLimitDelayMs,
  sleep,
  tryConsumeShopifyRequestSlot,
} from "./rate-limit";

export type ShopifyGraphqlError = { message: string; extensions?: { code?: string } };

type ShopifyCostStatus = {
  requestedQueryCost?: number;
  actualQueryCost?: number;
  throttleStatus?: {
    maximumAvailable?: number;
    currentlyAvailable?: number;
    restoreRate?: number;
  };
};

type ShopifyGraphqlEnvelope<T> = {
  data?: T | null;
  errors?: ShopifyGraphqlError[];
  extensions?: { cost?: ShopifyCostStatus };
};

const MAX_ATTEMPTS = 4;
const MAX_THROTTLE_WAIT_MS = 8_000;

function isThrottled(errors: ShopifyGraphqlError[] | undefined): boolean {
  return (errors ?? []).some(
    (e) =>
      e.extensions?.code === "THROTTLED" ||
      /throttled|rate limit/i.test(e.message ?? ""),
  );
}

function throttleWaitMs(cost: ShopifyCostStatus | undefined): number {
  const requested = cost?.requestedQueryCost ?? 0;
  const available = cost?.throttleStatus?.currentlyAvailable ?? 0;
  const restore = cost?.throttleStatus?.restoreRate ?? 50;
  if (requested <= available || restore <= 0) return 500;
  return Math.min(MAX_THROTTLE_WAIT_MS, Math.ceil(((requested - available) / restore) * 1000));
}

function retryAfterMs(header: string | null): number {
  if (!header) return 1_000;
  const seconds = Number.parseFloat(header);
  if (Number.isFinite(seconds)) return Math.min(MAX_THROTTLE_WAIT_MS, seconds * 1000);
  return 1_000;
}

/**
 * Executes one Admin GraphQL query/mutation.
 *
 * - Refreshes an expiring offline token when needed (and after a 401/403).
 * - Honors Shopify's cost-based throttle status and `Retry-After`.
 * - Normalizes GraphQL errors into `ShopifyError`.
 */
export async function shopifyGraphql<T>(input: {
  store: ShopifyStoreAuthFields;
  query: string;
  variables?: Record<string, unknown>;
  apiVersion?: string;
  /** Skip the in-process burst guard (used by install-time backfill). */
  skipLocalRateLimit?: boolean;
}): Promise<T> {
  const { store, query, variables, apiVersion, skipLocalRateLimit } = input;
  const url = shopifyGraphqlUrl(store.shopDomain, apiVersion ?? getShopifyApiVersion());

  let token = await getShopifyAccessToken(store);
  let refreshed = false;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    if (!skipLocalRateLimit && !tryConsumeShopifyRequestSlot(store.id)) {
      await sleep(shopifyRateLimitDelayMs(store.id) + 25);
    }

    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "X-Shopify-Access-Token": token,
      },
      body: JSON.stringify({ query, variables: variables ?? {} }),
      cache: "no-store",
    });

    const text = await res.text();
    let envelope: ShopifyGraphqlEnvelope<T> | null = null;
    try {
      envelope = JSON.parse(text) as ShopifyGraphqlEnvelope<T>;
    } catch {
      envelope = null;
    }

    if (res.status === 401 || res.status === 403) {
      if (!refreshed) {
        refreshed = true;
        try {
          token = await forceRefreshShopifyAccessToken(store);
          continue;
        } catch (err) {
          throw isShopifyAuthError(err)
            ? err
            : new ShopifyError("Shopify authorization failed", res.status);
        }
      }
      throw new ShopifyError("Shopify authorization failed", res.status);
    }

    if (res.status === 429) {
      await sleep(retryAfterMs(res.headers.get("retry-after")));
      continue;
    }

    if (!res.ok) {
      throw new ShopifyError(
        `Shopify API error (${res.status})`,
        res.status,
        undefined,
        Math.ceil(retryAfterMs(res.headers.get("retry-after")) / 1000),
      );
    }

    if (!envelope) {
      throw new ShopifyError("Shopify returned a malformed response", res.status);
    }

    const errors = envelope.errors ?? undefined;
    if (isThrottled(errors)) {
      await sleep(throttleWaitMs(envelope.extensions?.cost));
      continue;
    }

    if (errors && errors.length > 0) {
      const message = errors.map((e) => e.message).filter(Boolean).join("; ");
      logServerWarning("shopify_graphql_error", {
        shopDomain: store.shopDomain,
        message: message.slice(0, 300),
      });
      throw new ShopifyError(message || "Shopify GraphQL error", res.status, "GRAPHQL_ERROR");
    }

    if (envelope.data == null) {
      throw new ShopifyError("Shopify returned no data", res.status, "EMPTY_DATA");
    }

    return envelope.data;
  }

  throw new ShopifyError("Shopify API throttled the request — try again shortly", 429, "THROTTLED");
}
