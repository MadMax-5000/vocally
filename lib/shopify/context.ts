import type { ShopifyStore } from "@prisma/client";

import { prisma } from "@/lib/db/prisma";

import type { ShopifyWidgetContext } from "./verify";

export type ShopifyStorefrontContextInput = {
  store: Pick<
    ShopifyStore,
    | "shopName"
    | "shopDomain"
    | "primaryDomain"
    | "currencyCode"
    | "planName"
    | "ordersEnabled"
    | "productsEnabled"
    | "policyContext"
  >;
  ctx: ShopifyWidgetContext;
  /** Resolved product title for the page the shopper is viewing, when known. */
  productTitle?: string | null;
};

function formatMoney(amount: number | undefined, currency: string | undefined): string {
  if (typeof amount !== "number" || !Number.isFinite(amount)) return "";
  const code = currency?.trim() || "";
  const formatted = amount.toFixed(2);
  return code ? `${formatted} ${code}` : formatted;
}

/**
 * Channel-specific grounding appended to the system prompt for storefront
 * chats. Everything here comes from Shopify (app proxy / Admin API), never
 * from untrusted client input beyond the signed `ctx`.
 */
export function buildShopifyStorefrontContext(
  input: ShopifyStorefrontContextInput,
): string {
  const { store, ctx } = input;
  const lines: string[] = [];

  const storeName = store.shopName?.trim() || store.shopDomain;
  lines.push(
    `You are answering a shopper on the Shopify storefront of "${storeName}" (${store.primaryDomain || store.shopDomain}).`,
  );
  lines.push(
    "Help with product questions, availability, shipping, returns and order status. Use the Shopify tools to look up real store data — never invent products, prices, stock levels, policies or order details.",
  );

  if (store.currencyCode) {
    lines.push(`Store currency: ${store.currencyCode}.`);
  }

  if (ctx.email) {
    lines.push(`The shopper's email on file: ${ctx.email}.`);
  }

  if (ctx.productHandle) {
    const title = input.productTitle?.trim();
    lines.push(
      `The shopper is currently viewing the product page for ${title ? `"${title}"` : `handle "${ctx.productHandle}"`}. Prefer answers about that product when the question is ambiguous.`,
    );
  }

  const cart = ctx.cart;
  if (cart && ((cart.items?.length ?? 0) > 0 || (cart.itemCount ?? 0) > 0)) {
    const items = (cart.items ?? [])
      .slice(0, 10)
      .map((item) => `${item.quantity}x ${item.title}${item.price ? ` (${formatMoney(item.price, cart.currency ?? store.currencyCode ?? undefined)})` : ""}`)
      .join(", ");
    lines.push(
      `Current cart: ${items || `${cart.itemCount} item(s)`}${
        cart.totalPrice !== undefined
          ? ` — total ${formatMoney(cart.totalPrice, cart.currency ?? store.currencyCode ?? undefined)}`
          : ""
      }.`,
    );
  }

  if (store.ordersEnabled) {
    lines.push(
      "Order lookups: verify identity first — either the shopper is signed in to their Shopify account, or they must give the order number AND the email used on the order. Never reveal an order's contents, address or tracking to someone who has not been verified. Ask for one missing detail at a time.",
    );
  } else {
    lines.push(
      "Order lookups are switched off for this store. If the shopper asks about an order, explain that a teammate will follow up and offer to escalate.",
    );
  }

  if (store.policyContext?.trim()) {
    lines.push(`Store policies (authoritative, quote them when relevant):\n${store.policyContext.trim()}`);
  }

  lines.push(
    "Stay concise and conversational, like a helpful store assistant. Respond in the shopper's language (Arabic, Darija, French or English).",
  );

  return lines.join("\n\n");
}

export type ShopifySessionStore = {
  conversationId: string;
  visitorId: string;
  customerId: string | null;
  email: string | null;
  lastProductHandle: string | null;
  store: ShopifyStore;
};

/** Session → connected store. Store identity always comes from the session. */
export async function getShopifySessionStore(
  sessionId: string,
): Promise<ShopifySessionStore | null> {
  const conversation = await prisma.shopifyConversation.findUnique({
    where: { sessionId },
    include: { store: true },
  });
  if (!conversation) return null;
  if (conversation.store.uninstalledAt !== null) return null;

  return {
    conversationId: conversation.id,
    visitorId: conversation.visitorId,
    customerId: conversation.customerId,
    email: conversation.email,
    lastProductHandle: conversation.lastProductHandle,
    store: conversation.store,
  };
}
