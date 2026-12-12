import type { ToolContext } from "@/lib/ai/tools/types";
import { requestRefund } from "@/lib/refunds/service";

export async function handleRequestRefund(
  args: Record<string, unknown>,
  context: ToolContext,
): Promise<string> {
  const action = context.refund;
  if (!action?.enabled) {
    return JSON.stringify({
      error: "Refunds are not enabled for this agent. Offer to connect the customer with the team.",
    });
  }
  if (!context.agentId) {
    return JSON.stringify({ error: "Refunds need a connected agent." });
  }

  const orderNumber = typeof args.orderNumber === "string" ? args.orderNumber.trim() : "";
  const email = typeof args.email === "string" ? args.email.trim() : "";
  const amount = typeof args.amount === "number" ? args.amount : Number(args.amount);
  const reason = typeof args.reason === "string" ? args.reason.trim() : "";
  const confirmed = args.confirmed === true;

  if (!orderNumber || !email || !Number.isFinite(amount) || amount <= 0 || !reason) {
    return JSON.stringify({
      error:
        "Ask for the order number, the email used on the order, the amount and the reason before trying again.",
    });
  }

  const result = await requestRefund({
    orgId: context.orgId,
    agentId: context.agentId,
    sessionId: context.sessionId,
    action,
    orderNumber,
    email,
    amount,
    reason,
    confirmed,
  });

  return JSON.stringify(result);
}
