import { describe, expect, it } from "vitest";

import type { ResolvedRefundAction } from "@/lib/deploy/refund-action";
import { evaluateRefund, type RefundOrderSnapshot } from "../policy";

const action: ResolvedRefundAction = {
  enabled: true,
  mode: "threshold",
  maxAmount: 500,
  currency: "MAD",
  windowDays: 30,
  allowedReasons: ["damaged", "not_received"],
  dailyCap: 2000,
  notifyEmail: null,
};

const order: RefundOrderSnapshot = {
  orderNumber: "#1001",
  ageDays: 3,
  currency: "MAD",
  totalAmount: 900,
  refundedAmount: 100,
  refundable: true,
};

const base = {
  action,
  order,
  requestedAmount: 200,
  reason: "damaged",
  confirmed: true,
  executedLast24h: 0,
};

describe("evaluateRefund", () => {
  it("executes under the caps in threshold mode", () => {
    expect(evaluateRefund(base)).toEqual({ outcome: "execute", amount: 200 });
  });

  it("never executes without an explicit confirmation", () => {
    expect(evaluateRefund({ ...base, confirmed: false }).outcome).toBe("reject");
  });

  it("refuses more than what is still refundable", () => {
    expect(evaluateRefund({ ...base, requestedAmount: 801 }).outcome).toBe("reject");
  });

  it("refuses a reason outside the merchant policy", () => {
    expect(evaluateRefund({ ...base, reason: "changed_mind" }).outcome).toBe("reject");
  });

  it("refuses outside the refund window", () => {
    expect(
      evaluateRefund({ ...base, order: { ...order, ageDays: 31 } }).outcome,
    ).toBe("reject");
  });

  it("refuses a different currency", () => {
    expect(
      evaluateRefund({ ...base, order: { ...order, currency: "EUR" } }).outcome,
    ).toBe("reject");
  });

  it("asks a human above the per-refund cap", () => {
    expect(evaluateRefund({ ...base, requestedAmount: 700 })).toEqual({
      outcome: "approval",
      amount: 700,
      why: "amount_cap",
    });
  });

  it("asks a human when the daily cap would be exceeded", () => {
    expect(evaluateRefund({ ...base, executedLast24h: 1900 })).toEqual({
      outcome: "approval",
      amount: 200,
      why: "daily_cap",
    });
  });

  it("never executes in request mode", () => {
    expect(
      evaluateRefund({ ...base, action: { ...action, mode: "request" } }),
    ).toEqual({ outcome: "approval", amount: 200, why: "always_review" });
  });
});
