import { shopifyGraphql } from "./client";
import type { ShopifyStoreAuthFields } from "./auth";

/* ------------------------------------------------------------------ */
/* Shop                                                                */
/* ------------------------------------------------------------------ */

export type ShopifyShopInfo = {
  id: string;
  name: string;
  email: string | null;
  myshopifyDomain: string;
  currencyCode: string;
  primaryDomain: { host: string; url: string } | null;
  billingAddress: { countryCodeV2: string | null } | null;
  plan: { displayName: string } | null;
};

const SHOP_INFO_QUERY = /* GraphQL */ `
  query ShopInfo {
    shop {
      id
      name
      email
      myshopifyDomain
      currencyCode
      primaryDomain {
        host
        url
      }
      billingAddress {
        countryCodeV2
      }
      plan {
        displayName
      }
    }
  }
`;

export async function fetchShopInfo(
  store: ShopifyStoreAuthFields,
): Promise<ShopifyShopInfo> {
  const data = await shopifyGraphql<{ shop: ShopifyShopInfo }>({
    store,
    query: SHOP_INFO_QUERY,
    skipLocalRateLimit: true,
  });
  return data.shop;
}

export async function fetchGrantedScopes(
  store: ShopifyStoreAuthFields,
): Promise<string[]> {
  const data = await shopifyGraphql<{
    currentAppInstallation: { accessScopes: Array<{ handle: string }> };
  }>({
    store,
    query: /* GraphQL */ `
      query GrantedScopes {
        currentAppInstallation {
          accessScopes {
            handle
          }
        }
      }
    `,
    skipLocalRateLimit: true,
  });
  return data.currentAppInstallation.accessScopes.map((scope) => scope.handle);
}

/* ------------------------------------------------------------------ */
/* Policies                                                            */
/* ------------------------------------------------------------------ */

export type ShopifyShopPolicy = {
  id: string;
  title: string;
  body: string;
  url: string;
  type: string;
};

export async function fetchShopPolicies(
  store: ShopifyStoreAuthFields,
): Promise<ShopifyShopPolicy[]> {
  const data = await shopifyGraphql<{
    shop: { shopPolicies: ShopifyShopPolicy[] };
  }>({
    store,
    query: /* GraphQL */ `
      query ShopPolicies {
        shop {
          shopPolicies {
            id
            title
            body
            url
            type
          }
        }
      }
    `,
    skipLocalRateLimit: true,
  });
  return data.shop.shopPolicies ?? [];
}

/** Strips HTML so policy text is safe to inject into the system prompt. */
export function policyBodyToPlainText(html: string, maxChars = 2_000): string {
  const text = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > maxChars ? `${text.slice(0, maxChars)}…` : text;
}

/* ------------------------------------------------------------------ */
/* Products                                                            */
/* ------------------------------------------------------------------ */

export type ShopifyProduct = {
  id: string;
  title: string;
  handle: string;
  description: string | null;
  status: string;
  onlineStoreUrl: string | null;
  totalInventory: number | null;
  priceRangeV2: {
    minVariantPrice: { amount: string; currencyCode: string };
    maxVariantPrice: { amount: string; currencyCode: string };
  } | null;
  featuredImage: { url: string; altText: string | null } | null;
  variants: {
    edges: Array<{
      node: {
        id: string;
        title: string;
        availableForSale: boolean;
        price: string | null;
        sku: string | null;
      };
    }>;
  };
};

type ProductsQueryResult = {
  products: { edges: Array<{ node: ShopifyProduct }> };
};

const PRODUCT_FIELDS = /* GraphQL */ `
  fragment ProductFields on Product {
    id
    title
    handle
    description(truncateAt: 400)
    status
    onlineStoreUrl
    totalInventory
    priceRangeV2 {
      minVariantPrice {
        amount
        currencyCode
      }
      maxVariantPrice {
        amount
        currencyCode
      }
    }
    featuredImage {
      url
      altText
    }
    variants(first: 8) {
      edges {
        node {
          id
          title
          availableForSale
          price
          sku
        }
      }
    }
  }
`;

export async function searchProducts(
  store: ShopifyStoreAuthFields,
  input: { query?: string | null; limit?: number },
): Promise<ShopifyProduct[]> {
  const first = Math.min(Math.max(input.limit ?? 5, 1), 10);
  const data = await shopifyGraphql<ProductsQueryResult>({
    store,
    query: /* GraphQL */ `
      query SearchProducts($first: Int!, $query: String) {
        products(first: $first, query: $query, sortKey: RELEVANCE) {
          edges {
            node {
              ...ProductFields
            }
          }
        }
      }
      ${PRODUCT_FIELDS}
    `,
    variables: { first, query: input.query?.trim() || null },
  });
  return data.products.edges.map((edge) => edge.node);
}

export async function fetchProductByHandle(
  store: ShopifyStoreAuthFields,
  handle: string,
): Promise<ShopifyProduct | null> {
  const data = await shopifyGraphql<ProductsQueryResult>({
    store,
    query: /* GraphQL */ `
      query ProductByHandle($query: String!) {
        products(first: 1, query: $query) {
          edges {
            node {
              ...ProductFields
            }
          }
        }
      }
      ${PRODUCT_FIELDS}
    `,
    variables: { query: `handle:${handle.replace(/["\\]/g, "")}` },
  });
  return data.products.edges[0]?.node ?? null;
}

/* ------------------------------------------------------------------ */
/* Orders                                                              */
/* ------------------------------------------------------------------ */

export type ShopifyOrder = {
  id: string;
  name: string;
  email: string | null;
  createdAt: string;
  processedAt: string | null;
  cancelledAt: string | null;
  closed: boolean;
  displayFulfillmentStatus: string;
  displayFinancialStatus: string;
  totalPriceSet: { shopMoney: { amount: string; currencyCode: string } } | null;
  customer: { id: string; displayName: string | null; email: string | null } | null;
  lineItems: { edges: Array<{ node: { title: string; quantity: number } }> };
  fulfillments: Array<{
    createdAt: string;
    estimatedDeliveryAt: string | null;
    trackingInfo: Array<{ number: string | null; url: string | null; company: string | null }>;
  }>;
  refunds: Array<{
    id: string;
    totalRefundedSet: { shopMoney: { amount: string; currencyCode: string } } | null;
  }>;
};

type OrdersQueryResult = {
  orders: { edges: Array<{ node: ShopifyOrder }> };
};

const ORDER_FIELDS = /* GraphQL */ `
  fragment OrderFields on Order {
    id
    name
    email
    createdAt
    processedAt
    cancelledAt
    closed
    displayFulfillmentStatus
    displayFinancialStatus
    totalPriceSet {
      shopMoney {
        amount
        currencyCode
      }
    }
    customer {
      id
      displayName
      email
    }
    lineItems(first: 20) {
      edges {
        node {
          title
          quantity
        }
      }
    }
    fulfillments(first: 5) {
      createdAt
      estimatedDeliveryAt
      trackingInfo {
        number
        url
        company
      }
    }
    refunds {
      id
      totalRefundedSet {
        shopMoney {
          amount
          currencyCode
        }
      }
    }
  }
`;

export async function searchOrders(
  store: ShopifyStoreAuthFields,
  input: { query: string; limit?: number },
): Promise<ShopifyOrder[]> {
  const first = Math.min(Math.max(input.limit ?? 5, 1), 10);
  const data = await shopifyGraphql<OrdersQueryResult>({
    store,
    query: /* GraphQL */ `
      query SearchOrders($first: Int!, $query: String!) {
        orders(first: $first, query: $query, sortKey: CREATED_AT, reverse: true) {
          edges {
            node {
              ...OrderFields
            }
          }
        }
      }
      ${ORDER_FIELDS}
    `,
    variables: { first, query: input.query },
  });
  return data.orders.edges.map((edge) => edge.node);
}

export async function listCustomerOrders(
  store: ShopifyStoreAuthFields,
  input: { customerId: string; limit?: number },
): Promise<{ customer: { id: string; displayName: string | null; email: string | null } | null; orders: ShopifyOrder[] }> {
  const first = Math.min(Math.max(input.limit ?? 5, 1), 10);
  const data = await shopifyGraphql<{
    customer: {
      id: string;
      displayName: string | null;
      email: string | null;
      orders: { edges: Array<{ node: ShopifyOrder }> };
    } | null;
  }>({
    store,
    query: /* GraphQL */ `
      query CustomerOrders($id: ID!, $first: Int!) {
        customer(id: $id) {
          id
          displayName
          email
          orders(first: $first, sortKey: CREATED_AT, reverse: true) {
            edges {
              node {
                ...OrderFields
              }
            }
          }
        }
      }
      ${ORDER_FIELDS}
    `,
    variables: { id: input.customerId, first },
  });

  if (!data.customer) return { customer: null, orders: [] };
  return {
    customer: {
      id: data.customer.id,
      displayName: data.customer.displayName,
      email: data.customer.email,
    },
    orders: data.customer.orders.edges.map((edge) => edge.node),
  };
}

export function toShopifyCustomerGid(rawCustomerId: string): string {
  const trimmed = rawCustomerId.trim();
  if (trimmed.startsWith("gid://")) return trimmed;
  return `gid://shopify/Customer/${trimmed.replace(/\D/g, "")}`;
}

/**
 * Reads the signed-in shopper's email. Needs `read_customers` and protected
 * customer data approval; callers must tolerate `null` when access is denied.
 */
export async function fetchCustomerEmail(
  store: ShopifyStoreAuthFields,
  customerId: string,
): Promise<string | null> {
  try {
    const data = await shopifyGraphql<{ customer: { email: string | null } | null }>({
      store,
      query: /* GraphQL */ `
        query CustomerEmail($id: ID!) {
          customer(id: $id) {
            email
          }
        }
      `,
      variables: { id: toShopifyCustomerGid(customerId) },
      skipLocalRateLimit: true,
    });
    return data.customer?.email?.trim() || null;
  } catch {
    return null;
  }
}

/* ------------------------------------------------------------------ */
/* Webhooks                                                            */
/* ------------------------------------------------------------------ */

export type ShopifyWebhookTopic =
  | "APP_UNINSTALLED"
  | "ORDERS_CREATE"
  | "ORDERS_PAID"
  | "ORDERS_FULFILLED"
  | "ORDERS_CANCELLED"
  | "REFUNDS_CREATE"
  | "CUSTOMERS_DATA_REQUEST"
  | "CUSTOMERS_REDACT"
  | "SHOP_REDACT";

export async function registerWebhook(input: {
  store: ShopifyStoreAuthFields;
  topic: ShopifyWebhookTopic;
  callbackUrl: string;
}): Promise<string | null> {
  const data = await shopifyGraphql<{
    webhookSubscriptionCreate: {
      webhookSubscription: { id: string } | null;
      userErrors: Array<{ field: string[] | null; message: string }>;
    };
  }>({
    store: input.store,
    query: /* GraphQL */ `
      mutation RegisterWebhook(
        $topic: WebhookSubscriptionTopic!
        $uri: String!
      ) {
        webhookSubscriptionCreate(
          topic: $topic
          webhookSubscription: { uri: $uri, format: JSON }
        ) {
          webhookSubscription {
            id
          }
          userErrors {
            field
            message
          }
        }
      }
    `,
    variables: { topic: input.topic, uri: input.callbackUrl },
    skipLocalRateLimit: true,
  });

  const errors = data.webhookSubscriptionCreate.userErrors ?? [];
  if (errors.length > 0) {
    const message = errors.map((e) => e.message).join("; ");
    // "already been taken" just means a previous install already registered it.
    if (/already been taken|already exists/i.test(message)) return null;
    throw new Error(message);
  }
  return data.webhookSubscriptionCreate.webhookSubscription?.id ?? null;
}

export async function listWebhookIds(
  store: ShopifyStoreAuthFields,
): Promise<Array<{ id: string; topic: string; uri: string }>> {
  const data = await shopifyGraphql<{
    webhookSubscriptions: {
      edges: Array<{ node: { id: string; topic: string; uri: string } }>;
    };
  }>({
    store,
    query: /* GraphQL */ `
      query Webhooks {
        webhookSubscriptions(first: 50) {
          edges {
            node {
              id
              topic
              uri
            }
          }
        }
      }
    `,
    skipLocalRateLimit: true,
  });
  return data.webhookSubscriptions.edges.map((edge) => edge.node);
}
