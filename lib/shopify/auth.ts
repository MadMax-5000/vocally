import { prisma } from "@/lib/db/prisma";
import { decryptToken, encryptToken } from "@/lib/crypto/token-encryption";
import { logServerWarning } from "@/lib/logger";

import { getShopifyClientId, getShopifyClientSecret } from "./constants";
import { ShopifyError, ShopifyNotConfiguredError, ShopifyReauthRequiredError } from "./errors";

/** Refresh a little before expiry so in-flight calls never race the deadline. */
const TOKEN_REFRESH_SKEW_MS = 5 * 60 * 1000;

export type ShopifyTokenSet = {
  accessToken: string;
  scopes: string[];
  accessTokenExpiresAt: Date | null;
  refreshToken: string | null;
  refreshTokenExpiresAt: Date | null;
};

type ShopifyAccessTokenResponse = {
  access_token?: string;
  scope?: string;
  expires_in?: number;
  refresh_token?: string;
  refresh_token_expires_in?: number;
  error?: string;
  error_description?: string;
};

export type ShopifyStoreAuthFields = {
  id: string;
  shopDomain: string;
  accessTokenEnc: string;
  accessTokenExpiresAt: Date | null;
  refreshTokenEnc: string | null;
  refreshTokenExpiresAt: Date | null;
};

function requireCredentials(): { clientId: string; clientSecret: string } {
  const clientId = getShopifyClientId();
  const clientSecret = getShopifyClientSecret();
  if (!clientId || !clientSecret) throw new ShopifyNotConfiguredError();
  return { clientId, clientSecret };
}

function scopesFromResponse(raw: string | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(/[\s,]+/)
    .map((scope) => scope.trim())
    .filter(Boolean);
}

function toDate(seconds: number | undefined, fallbackMs = 0): Date | null {
  if (typeof seconds !== "number" || !Number.isFinite(seconds) || seconds <= 0) {
    return fallbackMs ? new Date(Date.now() + fallbackMs) : null;
  }
  return new Date(Date.now() + seconds * 1000);
}

async function postTokenRequest(
  shopDomain: string,
  body: Record<string, string>,
): Promise<ShopifyTokenSet> {
  const res = await fetch(`https://${shopDomain}/admin/oauth/access_token`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  const text = await res.text();
  let json: ShopifyAccessTokenResponse | null = null;
  try {
    json = JSON.parse(text) as ShopifyAccessTokenResponse;
  } catch {
    json = null;
  }

  if (!res.ok || !json?.access_token) {
    const detail = json?.error_description || json?.error || text.slice(0, 200);
    throw new ShopifyError(
      `Shopify token request failed (${res.status})${detail ? `: ${detail}` : ""}`,
      res.status,
    );
  }

  return {
    accessToken: json.access_token,
    scopes: scopesFromResponse(json.scope),
    accessTokenExpiresAt: toDate(json.expires_in),
    refreshToken: json.refresh_token ?? null,
    refreshTokenExpiresAt: toDate(json.refresh_token_expires_in),
  };
}

/** OAuth authorization-code grant → expiring offline access token. */
export async function exchangeAuthorizationCode(input: {
  shopDomain: string;
  code: string;
}): Promise<ShopifyTokenSet> {
  const { clientId, clientSecret } = requireCredentials();
  return postTokenRequest(input.shopDomain, {
    client_id: clientId,
    client_secret: clientSecret,
    code: input.code,
  });
}

/** Exchanges the stored refresh token for a fresh access token. */
export async function refreshShopifyAccessToken(input: {
  shopDomain: string;
  refreshToken: string;
}): Promise<ShopifyTokenSet> {
  const { clientId, clientSecret } = requireCredentials();
  return postTokenRequest(input.shopDomain, {
    client_id: clientId,
    client_secret: clientSecret,
    grant_type: "refresh_token",
    refresh_token: input.refreshToken,
  });
}

function isAccessTokenFresh(store: ShopifyStoreAuthFields, now = Date.now()): boolean {
  // No expiry recorded → non-expiring token (legacy install).
  if (!store.accessTokenExpiresAt) return true;
  return store.accessTokenExpiresAt.getTime() - TOKEN_REFRESH_SKEW_MS > now;
}

function canRefresh(store: ShopifyStoreAuthFields, now = Date.now()): boolean {
  if (!store.refreshTokenEnc) return false;
  if (!store.refreshTokenExpiresAt) return true;
  return store.refreshTokenExpiresAt.getTime() > now;
}

async function applyTokenSet(storeId: string, tokens: ShopifyTokenSet): Promise<void> {
  await prisma.shopifyStore.update({
    where: { id: storeId },
    data: {
      accessTokenEnc: encryptToken(tokens.accessToken),
      accessTokenExpiresAt: tokens.accessTokenExpiresAt,
      refreshTokenEnc: tokens.refreshToken ? encryptToken(tokens.refreshToken) : null,
      refreshTokenExpiresAt: tokens.refreshTokenExpiresAt,
      ...(tokens.scopes.length > 0 ? { scopes: tokens.scopes } : {}),
      lastError: null,
      lastErrorAt: null,
    },
  });
}

/** Returns a usable access token, refreshing (and persisting) when needed. */
export async function getShopifyAccessToken(store: ShopifyStoreAuthFields): Promise<string> {
  if (isAccessTokenFresh(store)) {
    return decryptToken(store.accessTokenEnc);
  }
  return forceRefreshShopifyAccessToken(store);
}

/** Ignores the recorded expiry and mints a new token (used after a 401). */
export async function forceRefreshShopifyAccessToken(
  store: ShopifyStoreAuthFields,
): Promise<string> {
  if (!canRefresh(store)) {
    await prisma.shopifyStore
      .update({
        where: { id: store.id },
        data: {
          lastError: "Shopify access token expired and cannot be refreshed — reconnect required",
          lastErrorAt: new Date(),
        },
      })
      .catch(() => undefined);
    throw new ShopifyReauthRequiredError();
  }

  const refreshToken = decryptToken(store.refreshTokenEnc as string);
  try {
    const tokens = await refreshShopifyAccessToken({
      shopDomain: store.shopDomain,
      refreshToken,
    });
    await applyTokenSet(store.id, tokens);
    return tokens.accessToken;
  } catch (err) {
    logServerWarning("shopify_token_refresh_failed", {
      storeId: store.id,
      shopDomain: store.shopDomain,
      message: err instanceof Error ? err.message : String(err),
    });
    await prisma.shopifyStore
      .update({
        where: { id: store.id },
        data: {
          lastError: "Shopify token refresh failed — reconnect required",
          lastErrorAt: new Date(),
        },
      })
      .catch(() => undefined);
    throw new ShopifyReauthRequiredError();
  }
}

export const __testing = {
  isAccessTokenFresh,
  canRefresh,
  TOKEN_REFRESH_SKEW_MS,
};
