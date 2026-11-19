import { createHmac } from "crypto";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  normalizeShopDomain,
  shopifySignedParamMessage,
  signShopifyWidgetContext,
  verifyShopifyAppProxySignature,
  verifyShopifyOAuthHmac,
  verifyShopifyWebhookHmac,
  verifyShopifyWidgetContext,
} from "../verify";

const SECRET = "test-shopify-client-secret";

beforeEach(() => {
  vi.stubEnv("SHOPIFY_CLIENT_SECRET", SECRET);
});

afterEach(() => {
  vi.unstubAllEnvs();
});

function base64Hmac(secret: string, body: string): string {
  return createHmac("sha256", secret).update(body).digest("base64");
}

function hexHmac(secret: string, message: string): string {
  return createHmac("sha256", secret).update(message).digest("hex");
}

describe("verifyShopifyWebhookHmac", () => {
  const body = JSON.stringify({ id: 1, name: "#1001" });

  it("accepts the base64 HMAC of the raw body", () => {
    expect(
      verifyShopifyWebhookHmac({
        rawBody: body,
        hmacHeader: base64Hmac(SECRET, body),
        clientSecret: SECRET,
      }),
    ).toBe(true);
  });

  it("rejects tampered bodies, wrong secrets and missing headers", () => {
    const header = base64Hmac(SECRET, body);
    expect(
      verifyShopifyWebhookHmac({
        rawBody: `${body} `,
        hmacHeader: header,
        clientSecret: SECRET,
      }),
    ).toBe(false);
    expect(
      verifyShopifyWebhookHmac({
        rawBody: body,
        hmacHeader: header,
        clientSecret: "other-secret",
      }),
    ).toBe(false);
    expect(
      verifyShopifyWebhookHmac({ rawBody: body, hmacHeader: null, clientSecret: SECRET }),
    ).toBe(false);
  });
});

describe("shopifySignedParamMessage", () => {
  it("sorts keys, joins values with commas and drops excluded keys", () => {
    const params = new URLSearchParams();
    params.append("shop", "demo.myshopify.com");
    params.append("timestamp", "1700000000");
    params.append("ids", "2");
    params.append("ids", "1");
    params.append("hmac", "deadbeef");

    expect(shopifySignedParamMessage(params, ["hmac"])).toBe(
      "ids=2,1shop=demo.myshopify.comtimestamp=1700000000",
    );
  });
});

describe("verifyShopifyOAuthHmac", () => {
  it("verifies the hex signature over the sorted query string", () => {
    const params = new URLSearchParams({
      shop: "demo.myshopify.com",
      code: "abc",
      state: "xyz",
      timestamp: "1700000000",
    });
    const message = shopifySignedParamMessage(params, ["hmac", "signature"]);
    params.set("hmac", hexHmac(SECRET, message));

    expect(verifyShopifyOAuthHmac(params, SECRET)).toBe(true);
    expect(verifyShopifyOAuthHmac(params, "wrong-secret")).toBe(false);
  });

  it("rejects a callback without hmac", () => {
    expect(
      verifyShopifyOAuthHmac(new URLSearchParams({ shop: "demo.myshopify.com" }), SECRET),
    ).toBe(false);
  });
});

describe("verifyShopifyAppProxySignature", () => {
  it("verifies app proxy requests including logged_in_customer_id", () => {
    const params = new URLSearchParams({
      shop: "demo.myshopify.com",
      path_prefix: "/apps/anselio",
      timestamp: "1700000000",
      logged_in_customer_id: "42",
    });
    const message = shopifySignedParamMessage(params, ["signature"]);
    params.set("signature", hexHmac(SECRET, message));

    expect(verifyShopifyAppProxySignature(params, SECRET)).toBe(true);

    params.set("logged_in_customer_id", "43");
    expect(verifyShopifyAppProxySignature(params, SECRET)).toBe(false);
  });
});

describe("signed widget context", () => {
  it("round-trips the storefront context", () => {
    const token = signShopifyWidgetContext({
      shop: "demo.myshopify.com",
      customerId: "42",
      email: "shopper@example.com",
    });

    const ctx = verifyShopifyWidgetContext(token, "demo.myshopify.com");
    expect(ctx).toMatchObject({
      shop: "demo.myshopify.com",
      customerId: "42",
      email: "shopper@example.com",
    });
  });

  it("rejects a context signed for a different shop", () => {
    const token = signShopifyWidgetContext({ shop: "demo.myshopify.com" });
    expect(verifyShopifyWidgetContext(token, "other.myshopify.com")).toBeNull();
  });

  it("rejects tampered tokens and expired contexts", () => {
    const token = signShopifyWidgetContext({ shop: "demo.myshopify.com" });
    expect(verifyShopifyWidgetContext(`${token}tampered`)).toBeNull();
    expect(verifyShopifyWidgetContext(null)).toBeNull();
    expect(verifyShopifyWidgetContext("not-a-token")).toBeNull();

    const expired = signShopifyWidgetContext({
      shop: "demo.myshopify.com",
      exp: Date.now() - 1_000,
    });
    expect(verifyShopifyWidgetContext(expired)).toBeNull();
  });
});

describe("normalizeShopDomain", () => {
  it("strips protocol, paths and casing", () => {
    expect(normalizeShopDomain("  HTTPS://Demo.MyShopify.com/admin ")).toBe(
      "demo.myshopify.com",
    );
    expect(normalizeShopDomain("demo.myshopify.com")).toBe("demo.myshopify.com");
    expect(normalizeShopDomain("   ")).toBeNull();
  });
});
