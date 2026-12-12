import { getWebChatChannel, parseWebChatConfig } from "@/lib/deploy/web-chat-config";

export const DEFAULT_REFUND_MAX_AMOUNT = 500;
export const DEFAULT_REFUND_DAILY_CAP = 2000;
export const DEFAULT_REFUND_WINDOW_DAYS = 30;

/** `request` = never move money; `threshold` = execute under the cap; `auto` = execute. */
export type RefundMode = "request" | "threshold" | "auto";

export const REFUND_REASONS = [
  "damaged",
  "wrong_item",
  "not_received",
  "late_delivery",
  "duplicate_charge",
  "changed_mind",
  "other",
] as const;

export type RefundActionConfig = {
  enabled?: boolean;
  mode?: RefundMode;
  maxAmount?: number;
  currency?: string;
  windowDays?: number;
  allowedReasons?: string[];
  dailyCap?: number;
  notifyEmail?: string;
};

export type ResolvedRefundAction = {
  enabled: boolean;
  mode: RefundMode;
  maxAmount: number;
  currency: string | null;
  windowDays: number;
  allowedReasons: string[];
  dailyCap: number;
  notifyEmail: string | null;
};

function parsePositiveNumber(value: unknown, min: number, max: number): number | undefined {
  if (typeof value !== "number" || !Number.isFinite(value)) return undefined;
  if (value < min || value > max) return undefined;
  return Math.round(value * 100) / 100;
}

function parseReasons(value: unknown): string[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const reasons = value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim())
    .filter((item) => (REFUND_REASONS as readonly string[]).includes(item));
  return Array.from(new Set(reasons));
}

export function parseRefundActionConfig(value: unknown): RefundActionConfig {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const raw = value as Record<string, unknown>;
  const result: RefundActionConfig = {};

  if (typeof raw.enabled === "boolean") result.enabled = raw.enabled;
  if (raw.mode === "request" || raw.mode === "threshold" || raw.mode === "auto") {
    result.mode = raw.mode;
  }
  const maxAmount = parsePositiveNumber(raw.maxAmount, 0.01, 100_000);
  if (maxAmount !== undefined) result.maxAmount = maxAmount;
  const dailyCap = parsePositiveNumber(raw.dailyCap, 0.01, 1_000_000);
  if (dailyCap !== undefined) result.dailyCap = dailyCap;
  if (
    typeof raw.windowDays === "number" &&
    Number.isInteger(raw.windowDays) &&
    raw.windowDays >= 0 &&
    raw.windowDays <= 365
  ) {
    result.windowDays = raw.windowDays;
  }
  if (typeof raw.currency === "string") {
    const currency = raw.currency.trim().toUpperCase();
    if (/^[A-Z]{3}$/.test(currency)) result.currency = currency;
  }
  const reasons = parseReasons(raw.allowedReasons);
  if (reasons) result.allowedReasons = reasons;
  if (typeof raw.notifyEmail === "string") {
    const email = raw.notifyEmail.trim();
    if (email) result.notifyEmail = email;
  }

  return result;
}

export function resolveRefundAction(
  channels: Pick<import("@prisma/client").AgentChannel, "channel" | "enabled" | "config">[],
): ResolvedRefundAction {
  const row = getWebChatChannel(channels);
  const parsed = row ? parseWebChatConfig(row.config) : {};
  const action = parsed.actions?.refund ?? {};

  return {
    enabled: action.enabled ?? false,
    mode: action.mode ?? "request",
    maxAmount: action.maxAmount ?? DEFAULT_REFUND_MAX_AMOUNT,
    currency: action.currency ?? null,
    windowDays: action.windowDays ?? DEFAULT_REFUND_WINDOW_DAYS,
    allowedReasons: action.allowedReasons ?? [],
    dailyCap: action.dailyCap ?? DEFAULT_REFUND_DAILY_CAP,
    notifyEmail: action.notifyEmail ?? null,
  };
}
