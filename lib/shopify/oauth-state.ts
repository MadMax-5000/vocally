import { createHmac, randomBytes, timingSafeEqual } from "crypto";

/** OAuth state lifetime — merchants should complete the install promptly. */
const STATE_TTL_MS = 15 * 60 * 1000;

export type ShopifyOAuthState = {
  version: 1;
  shop: string;
  agentId: string;
  orgId: string;
  nonce: string;
  exp: number;
};

function stateSecret(): string {
  const secret =
    process.env.SHOPIFY_CLIENT_SECRET?.trim() || process.env.TOKEN_ENCRYPTION_KEY?.trim();
  if (!secret) throw new Error("SHOPIFY_CLIENT_SECRET is not configured");
  return secret;
}

export function newShopifyOAuthNonce(): string {
  return randomBytes(16).toString("hex");
}

export function signShopifyOAuthState(
  payload: Omit<ShopifyOAuthState, "version" | "nonce" | "exp"> & {
    nonce?: string;
    exp?: number;
  },
): string {
  const body: ShopifyOAuthState = {
    version: 1,
    shop: payload.shop,
    agentId: payload.agentId,
    orgId: payload.orgId,
    nonce: payload.nonce ?? newShopifyOAuthNonce(),
    exp: payload.exp ?? Date.now() + STATE_TTL_MS,
  };
  const data = Buffer.from(JSON.stringify(body)).toString("base64url");
  const sig = createHmac("sha256", stateSecret()).update(data).digest("base64url");
  return `${data}.${sig}`;
}

export function verifyShopifyOAuthState(state: string | null | undefined): ShopifyOAuthState | null {
  if (!state) return null;
  const dot = state.lastIndexOf(".");
  if (dot <= 0) return null;

  const data = state.slice(0, dot);
  const sig = state.slice(dot + 1);
  const expected = createHmac("sha256", stateSecret()).update(data).digest("base64url");

  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(Buffer.from(data, "base64url").toString("utf8"));
  } catch {
    return null;
  }
  if (!parsed || typeof parsed !== "object") return null;

  const payload = parsed as ShopifyOAuthState;
  if (payload.version !== 1) return null;
  if (typeof payload.exp !== "number" || payload.exp < Date.now()) return null;
  if (!payload.shop || !payload.agentId || !payload.orgId) return null;
  return payload;
}
