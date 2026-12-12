import type { ShopifyStore } from "@prisma/client";

import type { ToolContext } from "@/lib/ai/tools/types";

import type { ShopifyStoreAuthFields } from "./auth";
import { getShopifySessionStore } from "./context";
import { searchOrders, toShopifyCustomerGid, type ShopifyOrder } from "./queries";

export const VERIFY_HINT =
  "To protect the shopper's privacy, ask for the order number and the email address used on the order (one at a time).";

export type ResolvedOrderStore = {
  store: ShopifyStore;
  customerId: string | null;
  email: string | null;
  lastProductHandle: string | null;
};

export function toAuthFields(store: ShopifyStore): ShopifyStoreAuthFields {
  return {
    id: store.id,
    shopDomain: store.shopDomain,
    accessTokenEnc: store.accessTokenEnc,
    accessTokenExpiresAt: store.accessTokenExpiresAt,
    refreshTokenEnc: store.refreshTokenEnc,
    refreshTokenExpiresAt: store.refreshTokenExpiresAt,
  };
}

export async function resolveOrderStore(
  context: ToolContext,
): Promise<ResolvedOrderStore | null> {
  if (context.shopify) {
    return {
      store: context.shopify.store,
      customerId: context.shopify.customerId,
      email: context.shopify.email,
      lastProductHandle: context.shopify.lastProductHandle,
    };
  }
  const sessionStore = await getShopifySessionStore(context.sessionId);
  if (sessionStore) {
    return {
      store: sessionStore.store,
      customerId: sessionStore.customerId,
      email: sessionStore.email,
      lastProductHandle: sessionStore.lastProductHandle,
    };
  }
  return null;
}

export function orderQueryNumber(raw: string): string | null {
  const cleaned = raw.replace(/[^0-9]/g, "");
  return cleaned ? cleaned : null;
}

/**
 * Finds one order and proves it belongs to the customer. Identity is either the
 * signed-in Shopify customer id or the email used at checkout.
 */
export async function findVerifiedOrder(input: {
  store: ShopifyStore;
  orderNumber: string;
  email: string;
  signedInCustomerId: string | null;
}): Promise<
  | { ok: true; order: ShopifyOrder }
  | { ok: false; error: string; needs?: string[] }
> {
  const providedEmail = input.email.trim().toLowerCase();
  const signedInCustomer = input.signedInCustomerId
    ? toShopifyCustomerGid(input.signedInCustomerId)
    : null;

  const auth = toAuthFields(input.store);
  const limit = 5;

  const attempts: string[] = [];
  if (signedInCustomer) {
    const numeric = signedInCustomer.split("/").pop() ?? "";
    attempts.push(`customer_id:${numeric} name:#${input.orderNumber}`);
  }
  if (providedEmail) {
    attempts.push(`name:#${input.orderNumber} email:${providedEmail}`);
    attempts.push(`name:${input.orderNumber} email:${providedEmail}`);
  }

  if (attempts.length === 0) {
    return { ok: false, error: `Identity verification required. ${VERIFY_HINT}`, needs: ["email"] };
  }

  for (const query of attempts) {
    const orders = await searchOrders(auth, { query, limit });
    const match = orders.find((order) => {
      const byCustomer =
        signedInCustomer !== null &&
        order.customer?.id !== undefined &&
        order.customer?.id !== null &&
        order.customer.id === signedInCustomer;
      const byEmail =
        providedEmail.length > 0 &&
        typeof order.email === "string" &&
        order.email.toLowerCase() === providedEmail;
      return byCustomer || byEmail;
    });
    if (match) return { ok: true, order: match };
  }

  return {
    ok: false,
    error:
      "No order matched those details. Confirm the order number and the email used at checkout, or escalate to a teammate.",
  };
}
