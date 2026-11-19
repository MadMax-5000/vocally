/**
 * Per-store guard against accidental bursts. Shopify's real limit is a
 * cost-based leaky bucket (returns `extensions.cost.throttleStatus`, which
 * `client.ts` honors); this in-process limiter just keeps a single chat turn
 * from firing a dozen parallel Admin API calls.
 */
const WINDOW_MS = 1_000;
const MAX_REQUESTS_PER_WINDOW = 4;

const requestsByStore = new Map<string, number[]>();

export function resetShopifyRateLimitForTests(): void {
  requestsByStore.clear();
}

/** Returns false when the caller should back off instead of sending. */
export function tryConsumeShopifyRequestSlot(storeId: string, now = Date.now()): boolean {
  const cutoff = now - WINDOW_MS;
  const recent = (requestsByStore.get(storeId) ?? []).filter((ts) => ts > cutoff);

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    requestsByStore.set(storeId, recent);
    return false;
  }

  recent.push(now);
  requestsByStore.set(storeId, recent);
  return true;
}

export function shopifyRateLimitDelayMs(storeId: string, now = Date.now()): number {
  const recent = requestsByStore.get(storeId) ?? [];
  if (recent.length === 0) return 0;
  const oldest = Math.min(...recent);
  return Math.max(0, oldest + WINDOW_MS - now);
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
