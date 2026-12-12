/** Stable *.myshopify.com domain — the canonical identifier for a Shopify install. */
export const SHOPIFY_SHOP_DOMAIN_PATTERN =
  /^[a-zA-Z0-9][a-zA-Z0-9-]*\.myshopify\.com$/;

/**
 * Pinned Admin API version. Shopify supports a version for 12 months, so bump
 * this together with `SHOPIFY_API_VERSION` in the environment when upgrading.
 */
export const SHOPIFY_DEFAULT_API_VERSION = "2026-10";

/**
 * Least-privilege scopes the agent needs:
 * - read_products       catalog, variants, prices, availability
 * - read_orders         order status, fulfillment, tracking
 * - read_customers      map the signed-in shopper to their orders
 * - read_legal_policies shipping / refund / privacy policy text
 * - write_orders        refundCreate, only when a human approves or the policy allows
 */
export const SHOPIFY_DEFAULT_SCOPES = [
  "read_products",
  "read_orders",
  "read_customers",
  "read_legal_policies",
  "write_orders",
] as const;

/** Scopes without which the channel cannot do anything useful. */
export const SHOPIFY_REQUIRED_SCOPES = [
  "read_products",
  "read_orders",
  "read_legal_policies",
] as const;

export function getShopifyApiVersion(): string {
  const fromEnv = process.env.SHOPIFY_API_VERSION?.trim();
  if (fromEnv && /^\d{4}-\d{2}$/.test(fromEnv)) return fromEnv;
  return SHOPIFY_DEFAULT_API_VERSION;
}

export function getShopifyScopes(): string[] {
  const fromEnv = process.env.SHOPIFY_SCOPES?.trim();
  if (fromEnv) {
    return fromEnv
      .split(/[\s,]+/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [...SHOPIFY_DEFAULT_SCOPES];
}

export function getShopifyClientId(): string | null {
  return process.env.SHOPIFY_CLIENT_ID?.trim() || null;
}

export function getShopifyClientSecret(): string | null {
  return process.env.SHOPIFY_CLIENT_SECRET?.trim() || null;
}

export function shopifyGraphqlUrl(shopDomain: string, apiVersion = getShopifyApiVersion()): string {
  return `https://${shopDomain}/admin/api/${apiVersion}/graphql.json`;
}

export function shopifyAuthorizeUrl(input: {
  shopDomain: string;
  clientId: string;
  scopes: string[];
  redirectUri: string;
  state: string;
}): string {
  const params = new URLSearchParams({
    client_id: input.clientId,
    scope: input.scopes.join(","),
    redirect_uri: input.redirectUri,
    state: input.state,
    // Request an expiring offline token so a leaked token is short-lived.
    expiring: "1",
  });
  return `https://${input.shopDomain}/admin/oauth/authorize?${params.toString()}`;
}

/** Deep link that opens the theme editor on the app-embed activation panel. */
export function shopifyThemeEditorEmbedUrl(shopDomain: string, appHandle: string): string {
  const appId = `${getShopifyClientId() ?? ""}/${appHandle}`;
  return `https://${shopDomain}/admin/themes/current/editor?context=apps&activateAppId=${encodeURIComponent(appId)}`;
}

export const SHOPIFY_APP_PROXY_PREFIX = "apps";
export const SHOPIFY_APP_PROXY_SUBPATH = "anselio";

/**
 * Lifetime of the signed widget context issued by the app proxy. Long enough to
 * cover a storefront chat left open in a tab (the widget is not refreshed on
 * every message), short enough that a leaked context stops working.
 */
export const SHOPIFY_WIDGET_CONTEXT_TTL_MS = 12 * 60 * 60 * 1000;
