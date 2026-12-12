import type { AgentDetailWithRelations } from "@/components/dashboard/agent-detail/agent-detail-types";
import {
  DEFAULT_REFUND_DAILY_CAP,
  DEFAULT_REFUND_MAX_AMOUNT,
  DEFAULT_REFUND_WINDOW_DAYS,
  resolveRefundAction,
  type RefundMode,
} from "@/lib/deploy/refund-action";

export type RefundActionDraft = {
  enabled: boolean;
  mode: RefundMode;
  maxAmount: number;
  dailyCap: number;
  windowDays: number;
  notifyEmail: string;
};

export function buildRefundActionDraft(agent: AgentDetailWithRelations): RefundActionDraft {
  const resolved = resolveRefundAction(agent.channels);
  return {
    enabled: resolved.enabled,
    mode: resolved.mode,
    maxAmount: resolved.maxAmount || DEFAULT_REFUND_MAX_AMOUNT,
    dailyCap: resolved.dailyCap || DEFAULT_REFUND_DAILY_CAP,
    windowDays: resolved.windowDays,
    notifyEmail: resolved.notifyEmail ?? "",
  };
}

export function refundDraftsEqual(a: RefundActionDraft, b: RefundActionDraft): boolean {
  return (
    a.enabled === b.enabled &&
    a.mode === b.mode &&
    a.maxAmount === b.maxAmount &&
    a.dailyCap === b.dailyCap &&
    a.windowDays === b.windowDays &&
    a.notifyEmail === b.notifyEmail
  );
}
