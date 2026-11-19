import { createHmac, timingSafeEqual } from "crypto";

import { SHOPIFY_WIDGET_CONTEXT_TTL_MS } from "./constants";

function safeEqual(a: string, b: string): boolean {
  const aBuf = Buffer.from(a);
  const bBuf = Buffer.from(b);
  if (aBuf.length !== bBuf.length) return false;
  return timingSafeEqual(aBuf, bBuf);
}

function hmacBase64(secret: string, body: string | Buffer): string {
  return createHmac("sha256", secret).update(body).digest("base64");
}

function hmacHex(secret: string, message: string): string {
  return createHmac("sha256", secret).update(message).digest("hex");
}

/**
 * Shopify signs every webhook with `X-Shopify-Hmac-Sha256`: base64 HMAC-SHA256
 * of the **raw** request body, keyed with the app's client secret.
 */
export function verifyShopifyWebhookHmac(input: {
  rawBody: string | Buffer;
  hmacHeader: string | null;
  clientSecret: string;
}): boolean {
  const { rawBody, hmacHeader, clientSecret } = input;
  if (!hmacHeader) return false;
  const expected = hmacBase64(clientSecret, rawBody);
  return safeEqual(expected, hmacHeader.trim());
}

/**
 * Sorted-parameter message used by both OAuth callbacks and app proxies:
 * `key=value` pairs joined with no separator, keys sorted, `signature`/`hmac`
 * removed. Array values are joined with a comma (Shopify's documented behavior).
 */
export function shopifySignedParamMessage(
  params: URLSearchParams | Record<string, string | string[] | undefined>,
  excludeKeys: string[],
): string {
  const entries: Array<[string, string]> = [];

  if (params instanceof URLSearchParams) {
    for (const key of new Set(params.keys())) {
      if (excludeKeys.includes(key)) continue;
      entries.push([key, params.getAll(key).join(",")]);
    }
  } else {
    for (const [key, value] of Object.entries(params)) {
      if (excludeKeys.includes(key)) continue;
      if (value === undefined) continue;
      entries.push([key, Array.isArray(value) ? value.join(",") : value]);
    }
  }

  return entries
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([key, value]) => `${key}=${value}`)
    .join("");
}

/** OAuth callback query string signature (`hmac` param, hex digest). */
export function verifyShopifyOAuthHmac(
  params: URLSearchParams,
  clientSecret: string,
): boolean {
  const provided = params.get("hmac");
  if (!provided) return false;
  const message = shopifySignedParamMessage(params, ["hmac", "signature"]);
  const expected = hmacHex(clientSecret, message);
  return safeEqual(expected, provided.toLowerCase());
}

/**
 * App proxy requests carry `signature` (hex). Shopify additionally forwards
 * `logged_in_customer_id` and the storefront path; those are part of the
 * signed message, so we must verify exactly what arrived.
 */
export function verifyShopifyAppProxySignature(
  params: URLSearchParams,
  clientSecret: string,
): boolean {
  const provided = params.get("signature");
  if (!provided) return false;
  const message = shopifySignedParamMessage(params, ["signature"]);
  const expected = hmacHex(clientSecret, message);
  return safeEqual(expected, provided.toLowerCase());
}

/* ------------------------------------------------------------------ */
/* Signed widget context                                               */
/* ------------------------------------------------------------------ */

export type ShopifyWidgetContext = {
  shop: string;
  /** Shopify customer id when the shopper is signed in. */
  customerId?: string | null;
  email?: string | null;
  /** Handle of the product page the shopper is looking at, if any. */
  productHandle?: string | null;
  pageUrl?: string | null;
  /** Compact cart snapshot collected by the storefront script. */
  cart?: {
    itemCount?: number;
    totalPrice?: number;
    currency?: string;
    items?: Array<{ title: string; quantity: number; price?: number }>;
  } | null;
  /** Epoch milliseconds. */
  exp: number;
};

function contextSecret(): string {
  const secret =
    process.env.SHOPIFY_CLIENT_SECRET?.trim() || process.env.TOKEN_ENCRYPTION_KEY?.trim();
  if (!secret) throw new Error("No secret available to sign Shopify widget context");
  return secret;
}

export function signShopifyWidgetContext(
  payload: Omit<ShopifyWidgetContext, "exp"> & { exp?: number },
): string {
  const body: ShopifyWidgetContext = {
    ...payload,
    exp: payload.exp ?? Date.now() + SHOPIFY_WIDGET_CONTEXT_TTL_MS,
  };
  const data = Buffer.from(JSON.stringify(body)).toString("base64url");
  const sig = hmacHex(contextSecret(), data);
  return `${data}.${sig}`;
}

export function verifyShopifyWidgetContext(
  token: string | null | undefined,
  expectedShop?: string,
): ShopifyWidgetContext | null {
  if (!token) return null;
  const dot = token.lastIndexOf(".");
  if (dot <= 0) return null;

  const data = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const expected = hmacHex(contextSecret(), data);
  if (!safeEqual(expected, sig)) return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(Buffer.from(data, "base64url").toString("utf8"));
  } catch {
    return null;
  }
  if (!parsed || typeof parsed !== "object") return null;

  const ctx = parsed as ShopifyWidgetContext;
  if (typeof ctx.shop !== "string" || typeof ctx.exp !== "number") return null;
  if (ctx.exp < Date.now()) return null;
  if (expectedShop && ctx.shop !== expectedShop) return null;
  return ctx;
}

/** Accepts `mystore.myshopify.com` and normalizes case/whitespace. */
export function normalizeShopDomain(input: string): string | null {
  const value = input.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "");
  return value || null;
}
