import type { ShopifyStore } from "@prisma/client";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { ToolContext } from "@/lib/ai/tools/types";

import type { ShopifyOrder } from "../queries";
import { searchOrders } from "../queries";
import { handleShopifyGetOrderStatus, handleShopifySearchProducts } from "../tools";

vi.mock("../queries", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../queries")>();
  return { ...actual, searchOrders: vi.fn(), listCustomerOrders: vi.fn() };
});

const store: ShopifyStore = {
  id: "store_1",
  orgId: "org_1",
  agentId: "agent_1",
  shopDomain: "demo.myshopify.com",
  shopId: "1",
  shopName: "Demo",
  shopEmail: null,
  planName: null,
  currencyCode: "MAD",
  countryCode: "MA",
  primaryDomain: null,
  scopes: [],
  accessTokenEnc: "enc",
  accessTokenExpiresAt: null,
  refreshTokenEnc: null,
  refreshTokenExpiresAt: null,
  autoReplyEnabled: true,
  productsEnabled: true,
  ordersEnabled: true,
  policyContext: null,
  policyCachedAt: null,
  widgetLastSeenAt: null,
  installedAt: new Date(),
  uninstalledAt: null,
  lastError: null,
  lastErrorAt: null,
  createdAt: new Date(),
  updatedAt: new Date(),
};

function context(overrides: { customerId?: string | null; email?: string | null } = {}): ToolContext {
  return {
    orgId: "org_1",
    sessionId: "session_1",
    channel: "SHOPIFY",
    shopify: {
      store,
      customerId: overrides.customerId ?? null,
      email: overrides.email ?? null,
      lastProductHandle: null,
    },
  };
}

function order(overrides: Partial<ShopifyOrder> = {}): ShopifyOrder {
  return {
    id: "gid://shopify/Order/1",
    name: "#1001",
    email: "shopper@example.com",
    createdAt: "2026-05-01T10:00:00Z",
    processedAt: "2026-05-01T10:00:00Z",
    cancelledAt: null,
    closed: false,
    displayFulfillmentStatus: "FULFILLED",
    displayFinancialStatus: "PAID",
    totalPriceSet: { shopMoney: { amount: "349.00", currencyCode: "MAD" } },
    customer: {
      id: "gid://shopify/Customer/42",
      displayName: "Shopper",
      email: "shopper@example.com",
    },
    lineItems: { edges: [{ node: { title: "Linen shirt", quantity: 1 } }] },
    fulfillments: [],
    refunds: [],
    ...overrides,
  };
}

beforeEach(() => {
  vi.mocked(searchOrders).mockReset();
});

describe("shopify_get_order_status identity checks", () => {
  it("requires an email when the shopper is not signed in", async () => {
    const result = JSON.parse(
      await handleShopifyGetOrderStatus({ orderNumber: "1001" }, context()),
    );

    expect(result.needs).toContain("email");
    expect(searchOrders).not.toHaveBeenCalled();
  });

  it("returns the order when the email matches", async () => {
    vi.mocked(searchOrders).mockResolvedValue([order()]);

    const result = JSON.parse(
      await handleShopifyGetOrderStatus(
        { orderNumber: "#1001", email: "Shopper@Example.com" },
        context(),
      ),
    );

    expect(result.verified).toBe(true);
    expect(result.order.orderNumber).toBe("#1001");
    expect(result.order.total).toBe("349.00 MAD");
  });

  it("refuses an order whose email does not match", async () => {
    vi.mocked(searchOrders).mockResolvedValue([order({ email: "other@example.com" })]);

    const result = JSON.parse(
      await handleShopifyGetOrderStatus(
        { orderNumber: "1001", email: "shopper@example.com" },
        context(),
      ),
    );

    expect(result.verified).toBe(false);
    expect(result.order).toBeUndefined();
  });

  it("trusts the signed-in customer id without an email", async () => {
    vi.mocked(searchOrders).mockResolvedValue([order({ email: null })]);

    const result = JSON.parse(
      await handleShopifyGetOrderStatus({ orderNumber: "1001" }, context({ customerId: "42" })),
    );

    expect(result.verified).toBe(true);
    expect(vi.mocked(searchOrders).mock.calls[0][1].query).toContain("customer_id:42");
  });

  it("stops when order lookups are disabled for the store", async () => {
    const disabled = context();
    if (disabled.shopify) disabled.shopify.store = { ...store, ordersEnabled: false };

    const result = JSON.parse(
      await handleShopifyGetOrderStatus({ orderNumber: "1001", email: "a@b.c" }, disabled),
    );

    expect(result.error).toContain("disabled");
    expect(searchOrders).not.toHaveBeenCalled();
  });
});

describe("shopify_search_products", () => {
  it("refuses product lookups when the store disabled them", async () => {
    const disabled = context();
    if (disabled.shopify) disabled.shopify.store = { ...store, productsEnabled: false };

    const result = JSON.parse(await handleShopifySearchProducts({ query: "shirt" }, disabled));
    expect(result.error).toContain("disabled");
  });
});
