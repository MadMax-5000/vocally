import type { ResolvedRefundAction } from "@/lib/deploy/refund-action";

export type RefundOrderSnapshot = {
  orderNumber: string;
  /** Whole days since the order was placed. */
  ageDays: number;
  currency: string;
  totalAmount: number;
  refundedAmount: number;
  refundable: boolean;
};

export type RefundDecision =
  | { outcome: "execute"; amount: number }
  | { outcome: "approval"; amount: number; why: string }
  | { outcome: "reject"; message: string };

const toCents = (value: number) => Math.round(value * 100);

/**
 * Deterministic refund gate. The model never decides: it passes the amount and
 * reason, this function says execute, ask a human, or no.
 */
export function evaluateRefund(input: {
  action: ResolvedRefundAction;
  order: RefundOrderSnapshot;
  requestedAmount: number;
  reason: string;
  confirmed: boolean;
  /** Sum of refunds already executed for this org in the last 24 hours. */
  executedLast24h: number;
}): RefundDecision {
  const { action, order } = input;
  const amount = toCents(input.requestedAmount);

  if (!input.confirmed) {
    return {
      outcome: "reject",
      message: "Ask the customer to confirm the amount and the reason before trying again.",
    };
  }
  if (!Number.isFinite(amount) || amount <= 0) {
    return { outcome: "reject", message: "The refund amount is not valid." };
  }
  if (!order.refundable) {
    return {
      outcome: "reject",
      message: "This order cannot be refunded online. Offer to connect the customer with the team.",
    };
  }
  if (action.allowedReasons.length > 0 && !action.allowedReasons.includes(input.reason)) {
    return {
      outcome: "reject",
      message: `This reason is not covered by the refund policy (${action.allowedReasons.join(", ")}). Offer to connect the customer with the team.`,
    };
  }
  if (action.currency && action.currency !== order.currency.toUpperCase()) {
    return {
      outcome: "reject",
      message: `Refunds are only issued in ${action.currency}. Offer to connect the customer with the team.`,
    };
  }

  const remaining = toCents(order.totalAmount) - toCents(order.refundedAmount);
  if (amount > remaining) {
    return {
      outcome: "reject",
      message: "The requested amount is higher than what is still refundable on this order.",
    };
  }
  if (order.ageDays > action.windowDays) {
    return {
      outcome: "reject",
      message: `This order is outside the ${action.windowDays}-day refund window. Offer to connect the customer with the team.`,
    };
  }

  const overCap = amount > toCents(action.maxAmount);
  const overDaily = toCents(input.executedLast24h) + amount > toCents(action.dailyCap);
  if (overDaily) {
    return { outcome: "approval", amount: amount / 100, why: "daily_cap" };
  }
  if (overCap) {
    return { outcome: "approval", amount: amount / 100, why: "amount_cap" };
  }
  if (action.mode === "request") {
    return { outcome: "approval", amount: amount / 100, why: "always_review" };
  }

  return { outcome: "execute", amount: amount / 100 };
}
