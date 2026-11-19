import type { ShopifyStore } from "@prisma/client";

import { prisma } from "@/lib/db/prisma";

import type { ToolContext, ToolDefinition } from "@/lib/ai/tools/types";

import type { ShopifyStoreAuthFields } from "./auth";
import { getShopifySessionStore } from "./context";
import {
  fetchProductByHandle,
  listCustomerOrders,
  searchOrders,
  searchProducts,
  toShopifyCustomerGid,
  type ShopifyOrder,
  type ShopifyProduct,
} from "./queries";

export const SHOPIFY_SEARCH_PRODUCTS: ToolDefinition = {
  type: "function",
  function: {
    name: "shopify_search_products",
    description:
      "Search this Shopify store's product catalog. Returns titles, handles, prices, availability and variants. Use it for product questions, recommendations, stock and sizing. Pass the shopper's own keywords.",
    parameters: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description:
            "Search keywords, e.g. 'blue hoodie', 'running shoes size 42'. Leave empty to list popular products.",
        },
      },
    },
  },
};

export const SHOPIFY_GET_ORDER_STATUS: ToolDefinition = {
  type: "function",
  function: {
    name: "shopify_get_order_status",
    description:
      "Look up one order's status, items, refunds and tracking. Requires the order number AND the email used on the order unless the shopper is signed in to their Shopify account.",
    parameters: {
      type: "object",
      properties: {
        orderNumber: {
          type: "string",
          description: "The order number exactly as the customer gives it, e.g. 1001 or #1001.",
        },
        email: {
          type: "string",
          description:
            "The email address used on the order. Omit only when the shopper is signed in to their Shopify account.",
        },
      },
      required: ["orderNumber"],
    },
  },
};

export const SHOPIFY_LIST_CUSTOMER_ORDERS: ToolDefinition = {
  type: "function",
  function: {
    name: "shopify_list_customer_orders",
    description:
      "List the most recent orders of the signed-in Shopify customer. Only available when the shopper is logged in to their store account.",
    parameters: {
      type: "object",
      properties: {
        limit: {
          type: "integer",
          description: "How many recent orders to list (1-10, default 5).",
        },
      },
    },
  },
};

export const SHOPIFY_TOOL_DEFINITIONS: ToolDefinition[] = [
  SHOPIFY_SEARCH_PRODUCTS,
  SHOPIFY_GET_ORDER_STATUS,
  SHOPIFY_LIST_CUSTOMER_ORDERS,
];

export const SHOPIFY_TOOL_NAMES = SHOPIFY_TOOL_DEFINITIONS.map((t) => t.function.name);

type ResolvedToolStore = {
  store: ShopifyStore;
  customerId: string | null;
  email: string | null;
  lastProductHandle: string | null;
};

async function resolveToolStore(context: ToolContext): Promise<ResolvedToolStore | null> {
  if (context.shopify) {
    return {
      store: context.shopify.store,
      customerId: context.shopify.customerId,
      email: context.shopify.email,
      lastProductHandle: context.shopify.lastProductHandle,
    };
  }
  const sessionStore = await getShopifySessionStore(context.sessionId);
  if (!sessionStore) return null;
  return {
    store: sessionStore.store,
    customerId: sessionStore.customerId,
    email: sessionStore.email,
    lastProductHandle: sessionStore.lastProductHandle,
  };
}

function toAuthFields(store: ShopifyStore): ShopifyStoreAuthFields {
  return {
    id: store.id,
    shopDomain: store.shopDomain,
    accessTokenEnc: store.accessTokenEnc,
    accessTokenExpiresAt: store.accessTokenExpiresAt,
    refreshTokenEnc: store.refreshTokenEnc,
    refreshTokenExpiresAt: store.refreshTokenExpiresAt,
  };
}

function money(amount: string | null | undefined, currency: string): string {
  if (!amount) return "";
  return `${amount} ${currency}`;
}

function formatProduct(product: ShopifyProduct): Record<string, unknown> {
  const currency =
    product.priceRangeV2?.minVariantPrice.currencyCode ?? "";
  const min = product.priceRangeV2?.minVariantPrice.amount;
  const max = product.priceRangeV2?.maxVariantPrice.amount;
  const priceRange =
    min && max && min !== max
      ? `${money(min, currency)} – ${money(max, currency)}`
      : money(min, currency);

  return {
    title: product.title,
    handle: product.handle,
    url: product.onlineStoreUrl ?? undefined,
    price: priceRange || undefined,
    available: (product.totalInventory ?? 0) > 0,
    description: product.description?.trim() || undefined,
    variants: product.variants.edges
      .map((edge) => edge.node)
      .filter((variant) => variant.availableForSale)
      .map((variant) => ({
        title: variant.title,
        price: variant.price ? money(variant.price, currency) : undefined,
        sku: variant.sku ?? undefined,
      }))
      .slice(0, 8),
  };
}

function formatOrder(order: ShopifyOrder): Record<string, unknown> {
  const currency = order.totalPriceSet?.shopMoney.currencyCode ?? "";
  const tracking = order.fulfillments
    .flatMap((fulfillment) => fulfillment.trackingInfo)
    .filter((info) => info.number || info.url)
    .map((info) => ({
      company: info.company ?? undefined,
      number: info.number ?? undefined,
      url: info.url ?? undefined,
    }));

  const estimatedDelivery = order.fulfillments
    .map((fulfillment) => fulfillment.estimatedDeliveryAt)
    .filter((value): value is string => Boolean(value))
    .sort()
    .pop() ?? undefined;

  const refunded = order.refunds
    .map((refund) => refund.totalRefundedSet?.shopMoney.amount)
    .filter((value): value is string => Boolean(value));

  return {
    orderNumber: order.name,
    placedAt: order.createdAt,
    paymentStatus: order.displayFinancialStatus,
    fulfillmentStatus: order.displayFulfillmentStatus,
    cancelled: Boolean(order.cancelledAt),
    total: order.totalPriceSet
      ? `${order.totalPriceSet.shopMoney.amount} ${currency}`
      : undefined,
    items: order.lineItems.edges.map((edge) => `${edge.node.quantity}x ${edge.node.title}`),
    tracking: tracking.length > 0 ? tracking : undefined,
    estimatedDeliveryAt: estimatedDelivery,
    refundedAmounts: refunded.length > 0 ? refunded.map((amount) => `${amount} ${currency}`) : undefined,
  };
}

function sanitizeSearchText(value: string): string {
  return value.replace(/["\\\n\r]/g, " ").replace(/\s+/g, " ").trim().slice(0, 120);
}

function orderQueryNumber(raw: string): string | null {
  const cleaned = raw.replace(/[^0-9]/g, "");
  return cleaned ? cleaned : null;
}

const VERIFY_HINT =
  "To protect the shopper's privacy, ask for the order number and the email address used on the order (one at a time).";

export async function handleShopifySearchProducts(
  args: Record<string, unknown>,
  context: ToolContext,
): Promise<string> {
  const resolved = await resolveToolStore(context);
  if (!resolved) {
    return JSON.stringify({ error: "This conversation is not linked to a Shopify store." });
  }
  if (!resolved.store.productsEnabled) {
    return JSON.stringify({
      error:
        "Product lookups are disabled for this store. Answer from the knowledge base and offer to escalate.",
    });
  }

  const rawQuery = typeof args.query === "string" ? args.query : "";
  const query = sanitizeSearchText(rawQuery);
  const auth = toAuthFields(resolved.store);

  const results = query
    ? await searchProducts(auth, { query })
    : await searchProducts(auth, { query: null, limit: 5 });

  return JSON.stringify({
    store: resolved.store.shopName ?? resolved.store.shopDomain,
    query: query || undefined,
    products: results.map(formatProduct),
    ...(results.length === 0
      ? { note: "No products matched. Try broader keywords or ask the shopper for details." }
      : {}),
  });
}

export async function handleShopifyGetOrderStatus(
  args: Record<string, unknown>,
  context: ToolContext,
): Promise<string> {
  const resolved = await resolveToolStore(context);
  if (!resolved) {
    return JSON.stringify({ error: "This conversation is not linked to a Shopify store." });
  }
  if (!resolved.store.ordersEnabled) {
    return JSON.stringify({
      error:
        "Order lookups are disabled for this store. Offer to escalate to a teammate instead.",
    });
  }

  const rawNumber = typeof args.orderNumber === "string" ? args.orderNumber : "";
  const orderNumber = orderQueryNumber(rawNumber);
  if (!orderNumber) {
    return JSON.stringify({ error: "Ask the shopper for their order number.", needs: "orderNumber" });
  }

  const providedEmail =
    typeof args.email === "string" ? args.email.trim().toLowerCase() : "";
  const signedInCustomer = resolved.customerId
    ? toShopifyCustomerGid(resolved.customerId)
    : null;

  const auth = toAuthFields(resolved.store);
  const limit = 5;

  const attempts: string[] = [];
  if (signedInCustomer) {
    const numeric = signedInCustomer.split("/").pop() ?? "";
    attempts.push(`customer_id:${numeric} name:#${orderNumber}`);
  }
  if (providedEmail) {
    attempts.push(`name:#${orderNumber} email:${providedEmail}`);
    attempts.push(`name:${orderNumber} email:${providedEmail}`);
  }

  if (attempts.length === 0) {
    return JSON.stringify({
      error: `Identity verification required. ${VERIFY_HINT}`,
      needs: ["email"],
    });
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

    if (match) {
      return JSON.stringify({ verified: true, order: formatOrder(match) });
    }
  }

  return JSON.stringify({
    error:
      "No order matched those details. Confirm the order number and the email used at checkout, or escalate to a teammate.",
    verified: false,
  });
}

export async function handleShopifyListCustomerOrders(
  args: Record<string, unknown>,
  context: ToolContext,
): Promise<string> {
  const resolved = await resolveToolStore(context);
  if (!resolved) {
    return JSON.stringify({ error: "This conversation is not linked to a Shopify store." });
  }
  if (!resolved.store.ordersEnabled) {
    return JSON.stringify({ error: "Order lookups are disabled for this store." });
  }
  if (!resolved.customerId) {
    return JSON.stringify({
      error:
        "The shopper is not signed in to their store account, so their order list cannot be shown. Ask for the order number and email instead, then use shopify_get_order_status.",
      needs: ["orderNumber", "email"],
    });
  }

  const rawLimit = typeof args.limit === "number" ? args.limit : Number(args.limit);
  const limit = Number.isFinite(rawLimit) ? Math.min(Math.max(Math.trunc(rawLimit), 1), 10) : 5;

  const auth = toAuthFields(resolved.store);
  const result = await listCustomerOrders(auth, {
    customerId: toShopifyCustomerGid(resolved.customerId),
    limit,
  });

  if (!result.customer) {
    return JSON.stringify({
      error: "The signed-in customer could not be found in this store.",
    });
  }

  return JSON.stringify({
    customer: result.customer.displayName ?? result.customer.email ?? "Customer",
    orders: result.orders.map(formatOrder),
    ...(result.orders.length === 0 ? { note: "This customer has no orders yet." } : {}),
  });
}

/** Persists lightweight page context on the conversation row for later turns. */
export async function touchShopifyConversation(input: {
  conversationId: string;
  customerId?: string | null;
  email?: string | null;
  cartToken?: string | null;
  lastProductHandle?: string | null;
  storeEmail?: string | null;
}): Promise<void> {
  await prisma.shopifyConversation
    .update({
      where: { id: input.conversationId },
      data: {
        ...(input.customerId !== undefined ? { customerId: input.customerId } : {}),
        email: input.email ?? input.storeEmail ?? undefined,
        ...(input.cartToken !== undefined ? { cartToken: input.cartToken } : {}),
        ...(input.lastProductHandle !== undefined
          ? { lastProductHandle: input.lastProductHandle }
          : {}),
        lastInboundAt: new Date(),
      },
    })
    .catch(() => undefined);
}

export { fetchProductByHandle };
