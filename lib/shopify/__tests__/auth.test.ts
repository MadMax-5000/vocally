import { describe, expect, it } from "vitest";

import { __testing as authTesting, type ShopifyStoreAuthFields } from "../auth";
import { policyBodyToPlainText, toShopifyCustomerGid } from "../queries";
import { buildShopifyPolicyContext } from "../store-service";

const NOW = new Date("2026-06-01T12:00:00Z").getTime();

function store(overrides: Partial<ShopifyStoreAuthFields> = {}): ShopifyStoreAuthFields {
  return {
    id: "store_1",
    shopDomain: "demo.myshopify.com",
    accessTokenEnc: "enc",
    accessTokenExpiresAt: null,
    refreshTokenEnc: null,
    refreshTokenExpiresAt: null,
    ...overrides,
  };
}

describe("Shopify token freshness", () => {
  it("treats tokens without an expiry as non-expiring", () => {
    expect(authTesting.isAccessTokenFresh(store(), NOW)).toBe(true);
  });

  it("refreshes inside the skew window", () => {
    const fresh = new Date(NOW + authTesting.TOKEN_REFRESH_SKEW_MS + 60_000);
    const stale = new Date(NOW + authTesting.TOKEN_REFRESH_SKEW_MS - 60_000);

    expect(authTesting.isAccessTokenFresh(store({ accessTokenExpiresAt: fresh }), NOW)).toBe(
      true,
    );
    expect(authTesting.isAccessTokenFresh(store({ accessTokenExpiresAt: stale }), NOW)).toBe(
      false,
    );
  });

  it("only refreshes when a live refresh token exists", () => {
    expect(authTesting.canRefresh(store({ refreshTokenEnc: "enc" }), NOW)).toBe(true);
    expect(authTesting.canRefresh(store({ refreshTokenEnc: null }), NOW)).toBe(false);
    expect(
      authTesting.canRefresh(
        store({
          refreshTokenEnc: "enc",
          refreshTokenExpiresAt: new Date(NOW - 1_000),
        }),
        NOW,
      ),
    ).toBe(false);
  });
});

describe("policyBodyToPlainText", () => {
  it("strips markup and scripts, decodes entities and truncates", () => {
    expect(
      policyBodyToPlainText(
        "<style>p{color:red}</style><p>Returns within <strong>30</strong> days&nbsp;&amp; no questions.</p>",
      ),
    ).toBe("Returns within 30 days & no questions.");

    expect(policyBodyToPlainText("<p>abcdef</p>", 4)).toBe("abcd…");
  });
});

describe("buildShopifyPolicyContext", () => {
  it("joins non-empty policies and honors the character budget", () => {
    const context = buildShopifyPolicyContext(
      [
        { id: "1", title: "Shipping", body: "<p>Ships in 2 days</p>", url: "", type: "" },
        { id: "2", title: "Empty", body: "   ", url: "", type: "" },
        { id: "3", title: "Returns", body: "<p>30 days</p>", url: "", type: "" },
      ],
      10_000,
    );

    expect(context).toContain("Shipping: Ships in 2 days");
    expect(context).toContain("Returns: 30 days");
    expect(context).not.toContain("Empty");
  });
});

describe("toShopifyCustomerGid", () => {
  it("normalizes numeric ids and keeps existing gids", () => {
    expect(toShopifyCustomerGid("42")).toBe("gid://shopify/Customer/42");
    expect(toShopifyCustomerGid("gid://shopify/Customer/42")).toBe(
      "gid://shopify/Customer/42",
    );
    expect(toShopifyCustomerGid(" 42 ")).toBe("gid://shopify/Customer/42");
  });
});
