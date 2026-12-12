import { randomUUID } from "node:crypto";

import { prisma } from "@/lib/db/prisma";
import type { ResolvedRefundAction } from "@/lib/deploy/refund-action";
import { logServerWarning } from "@/lib/logger";
import { sendEmail } from "@/lib/email/send";
import { evaluateRefund } from "@/lib/refunds/policy";
import { fetchRefundOrder, refundOrder } from "@/lib/shopify/refunds";
import { getShopifyStoreForAgent } from "@/lib/shopify/store-service";

export type RequestRefundResult =
  | { status: "executed"; message: string }
  | { status: "pending_approval"; message: string }
  | { status: "rejected"; message: string };

const CONNECT_TEAM =
  "Offer to connect the customer with the team: refunds cannot be processed here right now.";

const DAY_MS = 24 * 60 * 60 * 1000;

async function notifyPending(input: {
  to: string | null;
  orgName: string;
  orderNumber: string;
  amount: number;
  currency: string;
  reason: string;
  why: string;
}): Promise<void> {
  if (!input.to || !process.env.RESEND_API_KEY) return;
  try {
    await sendEmail({
      to: input.to,
      subject: `Refund to approve — order ${input.orderNumber}`,
      body: [
        `A refund is waiting for approval for ${input.orgName}.`,
        `Order: ${input.orderNumber}`,
        `Amount: ${input.amount.toFixed(2)} ${input.currency}`,
        `Reason: ${input.reason}`,
        `Trigger: ${input.why}`,
        "",
        "Approve or reject it in Dashboard → Refunds.",
      ].join("\n"),
    });
  } catch {
    logServerWarning("refund_notify_email_failed", { orgName: input.orgName });
  }
}

/**
 * Runs one agent-initiated refund through the policy, then executes it or files
 * it for approval. This is the only path from the LLM to money.
 */
export async function requestRefund(input: {
  orgId: string;
  agentId: string;
  sessionId: string;
  action: ResolvedRefundAction;
  orderNumber: string;
  email: string;
  amount: number;
  reason: string;
  confirmed: boolean;
}): Promise<RequestRefundResult> {
  const store = await getShopifyStoreForAgent(input.agentId, input.orgId);
  if (!store || store.uninstalledAt) {
    return { status: "rejected", message: CONNECT_TEAM };
  }
  if (!store.scopes.includes("write_orders")) {
    return {
      status: "rejected",
      message:
        "Refunds need the store to be reconnected with write access. Tell the customer the team will handle it and escalate.",
    };
  }

  const order = await fetchRefundOrder({
    store,
    orderNumber: input.orderNumber,
    email: input.email,
  });
  if (!order) {
    return {
      status: "rejected",
      message:
        "No order matched that order number and email. Ask the customer to confirm both, or escalate to a teammate.",
    };
  }

  const since = new Date(Date.now() - DAY_MS);
  const [recent, duplicate] = await Promise.all([
    prisma.refundRequest.aggregate({
      where: {
        orgId: input.orgId,
        status: "EXECUTED",
        executedAt: { gte: since },
      },
      _sum: { amount: true },
    }),
    prisma.refundRequest.findFirst({
      where: {
        orgId: input.orgId,
        sessionId: input.sessionId,
        orderNumber: order.name,
        status: "PENDING",
      },
      select: { id: true },
    }),
  ]);

  if (duplicate) {
    return {
      status: "pending_approval",
      message:
        "A refund request for this order is already waiting for the team. Tell the customer it is being reviewed.",
    };
  }

  const decision = evaluateRefund({
    action: input.action,
    order: {
      orderNumber: order.name,
      ageDays: Math.floor((Date.now() - order.createdAt.getTime()) / DAY_MS),
      currency: order.currency,
      totalAmount: order.totalAmount,
      refundedAmount: order.refundedAmount,
      refundable: !order.cancelled && order.saleTransaction !== null,
    },
    requestedAmount: input.amount,
    reason: input.reason,
    confirmed: input.confirmed,
    executedLast24h: recent._sum.amount ? recent._sum.amount.toNumber() : 0,
  });

  if (decision.outcome === "reject") {
    return { status: "rejected", message: decision.message };
  }

  const row = await prisma.refundRequest.create({
    data: {
      orgId: input.orgId,
      agentId: input.agentId,
      sessionId: input.sessionId,
      orderNumber: order.name,
      customerEmail: input.email.trim().toLowerCase(),
      amount: decision.amount,
      currency: order.currency,
      reason: input.reason,
      status: "PENDING",
      idempotencyKey: randomUUID(),
    },
  });

  if (decision.outcome === "approval") {
    const agent = await prisma.agent.findUnique({
      where: { id: input.agentId },
      select: { name: true, org: { select: { name: true } } },
    });
    await notifyPending({
      to: input.action.notifyEmail,
      orgName: agent?.org.name ?? "your store",
      orderNumber: order.name,
      amount: decision.amount,
      currency: order.currency,
      reason: input.reason,
      why: decision.why,
    });
    return {
      status: "pending_approval",
      message:
        "The refund request was recorded and is waiting for the team to approve it. Tell the customer the team will confirm shortly — do not promise a refund date.",
    };
  }

  const executed = await executeRefundRequest(row.id);
  if (!executed.ok) {
    return {
      status: "rejected",
      message: `The refund could not be completed (${executed.error}). Tell the customer the team will follow up.`,
    };
  }
  return {
    status: "executed",
    message: `The refund of ${decision.amount.toFixed(2)} ${order.currency} is confirmed.`,
  };
}

/** Moves money for one PENDING/APPROVED request. Safe to call twice. */
export async function executeRefundRequest(
  id: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const row = await prisma.refundRequest.findUnique({ where: { id } });
  if (!row) return { ok: false, error: "request not found" };
  if (row.status === "EXECUTED") return { ok: true };
  if (row.status !== "PENDING" && row.status !== "APPROVED") {
    return { ok: false, error: `request is ${row.status}` };
  }

  const store = await getShopifyStoreForAgent(row.agentId, row.orgId);
  if (!store || store.uninstalledAt) {
    return fail(row.id, "Shopify store is not connected");
  }

  const order = await fetchRefundOrder({
    store,
    orderNumber: row.orderNumber,
    email: row.customerEmail ?? "",
  });
  if (!order || !order.saleTransaction) {
    return fail(row.id, "Order or original transaction not found");
  }

  const amount = row.amount.toNumber();
  const remaining = order.totalAmount - order.refundedAmount;
  if (amount > remaining) {
    return fail(row.id, "Requested amount is above what is still refundable");
  }

  try {
    const result = await refundOrder({
      store,
      orderId: order.id,
      parentTransactionId: order.saleTransaction.id,
      gateway: order.saleTransaction.gateway,
      amount,
      currency: order.currency,
      note: `Refund requested by the AI agent (${row.reason}).`,
      idempotencyKey: row.idempotencyKey,
    });
    await prisma.refundRequest.update({
      where: { id: row.id },
      data: {
        status: "EXECUTED",
        externalRefundId: result.refundId,
        executedAt: new Date(),
        error: null,
      },
    });
    return { ok: true };
  } catch (err) {
    return fail(row.id, err instanceof Error ? err.message : "refund failed");
  }
}

async function fail(id: string, error: string): Promise<{ ok: false; error: string }> {
  await prisma.refundRequest.update({
    where: { id },
    data: { status: "FAILED", error: error.slice(0, 500) },
  });
  logServerWarning("refund_failed", { id, error: error.slice(0, 200) });
  return { ok: false, error };
}
