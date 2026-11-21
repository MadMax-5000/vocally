/**
 * Repull's Starter plan allows 500 requests per minute per workspace, but a
 * guest thread should never burst. This per-process guard keeps automatic
 * replies well under the platform limit; it is not distributed across
 * instances.
 */
const WINDOW_MS = 60_000;
const MAX_SENDS_PER_WINDOW = 30;

const sendsByAccount = new Map<string, number[]>();

export function resetRepullSendRateLimitForTests(): void {
  sendsByAccount.clear();
}

export function tryConsumeRepullSendSlot(
  accountId: string,
  now = Date.now(),
): boolean {
  const cutoff = now - WINDOW_MS;
  const recent = (sendsByAccount.get(accountId) ?? []).filter((ts) => ts > cutoff);

  if (recent.length >= MAX_SENDS_PER_WINDOW) {
    sendsByAccount.set(accountId, recent);
    return false;
  }

  recent.push(now);
  sendsByAccount.set(accountId, recent);
  return true;
}
