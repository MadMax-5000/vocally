import type { ShopifyStore } from "@prisma/client";

import { prisma } from "@/lib/db/prisma";
import { decryptToken, encryptToken } from "@/lib/crypto/token-encryption";
import { logServerWarning } from "@/lib/logger";

import type { ShopifyTokenSet } from "./auth";
import { policyBodyToPlainText, type ShopifyShopPolicy } from "./queries";

export type ShopifyStoreSettings = {
  connected: boolean;
  shopDomain: string | null;
  shopName: string | null;
  primaryDomain: string | null;
  planName: string | null;
  currencyCode: string | null;
  countryCode: string | null;
  scopes: string[];
  autoReplyEnabled: boolean;
  productsEnabled: boolean;
  ordersEnabled: boolean;
  policyCachedAt: string | null;
  widgetLastSeenAt: string | null;
  installedAt: string | null;
  uninstalledAt: string | null;
  lastError: string | null;
  lastErrorAt: string | null;
};

export function toShopifyStoreSettings(store: ShopifyStore | null): ShopifyStoreSettings {
  if (!store) {
    return {
      connected: false,
      shopDomain: null,
      shopName: null,
      primaryDomain: null,
      planName: null,
      currencyCode: null,
      countryCode: null,
      scopes: [],
      autoReplyEnabled: true,
      productsEnabled: true,
      ordersEnabled: true,
      policyCachedAt: null,
      widgetLastSeenAt: null,
      installedAt: null,
      uninstalledAt: null,
      lastError: null,
      lastErrorAt: null,
    };
  }

  return {
    connected: store.uninstalledAt === null && Boolean(store.accessTokenEnc),
    shopDomain: store.shopDomain,
    shopName: store.shopName,
    primaryDomain: store.primaryDomain,
    planName: store.planName,
    currencyCode: store.currencyCode,
    countryCode: store.countryCode,
    scopes: store.scopes,
    autoReplyEnabled: store.autoReplyEnabled,
    productsEnabled: store.productsEnabled,
    ordersEnabled: store.ordersEnabled,
    policyCachedAt: store.policyCachedAt?.toISOString() ?? null,
    widgetLastSeenAt: store.widgetLastSeenAt?.toISOString() ?? null,
    installedAt: store.installedAt.toISOString(),
    uninstalledAt: store.uninstalledAt?.toISOString() ?? null,
    lastError: store.lastError,
    lastErrorAt: store.lastErrorAt?.toISOString() ?? null,
  };
}

export type ShopifyInstallInput = {
  orgId: string;
  agentId: string;
  shopDomain: string;
  shopId: string | null;
  shopName: string | null;
  shopEmail: string | null;
  planName: string | null;
  currencyCode: string | null;
  countryCode: string | null;
  primaryDomain: string | null;
  tokens: ShopifyTokenSet;
};

/** Creates or refreshes the store row for one agent. Never touches other agents. */
export async function upsertShopifyStore(input: ShopifyInstallInput): Promise<ShopifyStore> {
  const data = {
    orgId: input.orgId,
    agentId: input.agentId,
    shopDomain: input.shopDomain,
    shopId: input.shopId,
    shopName: input.shopName,
    shopEmail: input.shopEmail,
    planName: input.planName,
    currencyCode: input.currencyCode,
    countryCode: input.countryCode,
    primaryDomain: input.primaryDomain,
    scopes: input.tokens.scopes,
    accessTokenEnc: encryptToken(input.tokens.accessToken),
    accessTokenExpiresAt: input.tokens.accessTokenExpiresAt,
    refreshTokenEnc: input.tokens.refreshToken ? encryptToken(input.tokens.refreshToken) : null,
    refreshTokenExpiresAt: input.tokens.refreshTokenExpiresAt,
    installedAt: new Date(),
    uninstalledAt: null,
    lastError: null,
    lastErrorAt: null,
  };

  const existing = await prisma.shopifyStore.findUnique({
    where: { agentId: input.agentId },
    select: { id: true },
  });

  if (existing) {
    return prisma.shopifyStore.update({ where: { id: existing.id }, data });
  }

  return prisma.shopifyStore.create({ data });
}

export async function getShopifyStoreForAgent(
  agentId: string,
  orgId?: string,
): Promise<ShopifyStore | null> {
  return prisma.shopifyStore.findFirst({
    where: { agentId, ...(orgId ? { orgId } : {}) },
  });
}

export async function getShopifyStoreByDomain(
  shopDomain: string,
): Promise<ShopifyStore | null> {
  return prisma.shopifyStore.findUnique({ where: { shopDomain } });
}

export async function markShopifyStoreError(
  storeId: string,
  message: string,
): Promise<void> {
  await prisma.shopifyStore
    .update({
      where: { id: storeId },
      data: { lastError: message.slice(0, 500), lastErrorAt: new Date() },
    })
    .catch(() => undefined);
}

export async function clearShopifyStoreError(storeId: string): Promise<void> {
  await prisma.shopifyStore
    .update({ where: { id: storeId }, data: { lastError: null, lastErrorAt: null } })
    .catch(() => undefined);
}

/**
 * Records that the storefront widget loaded. Throttled: a busy storefront must
 * not write to the database on every page view.
 */
export async function markShopifyWidgetSeen(
  storeId: string,
  lastSeenAt: Date | null,
  minIntervalMs = 5 * 60 * 1000,
): Promise<void> {
  if (lastSeenAt && Date.now() - lastSeenAt.getTime() < minIntervalMs) return;

  await prisma.shopifyStore
    .update({ where: { id: storeId }, data: { widgetLastSeenAt: new Date() } })
    .catch((err: unknown) => {
      logServerWarning("shopify_widget_seen_update_failed", {
        storeId,
        message: err instanceof Error ? err.message : String(err),
      });
    });
}

/** Clears tokens so the store cannot be used until it reinstalls the app. */
export async function markShopifyStoreUninstalled(shopDomain: string): Promise<void> {
  await prisma.shopifyStore.updateMany({
    where: { shopDomain },
    data: {
      uninstalledAt: new Date(),
      accessTokenEnc: "",
      accessTokenExpiresAt: null,
      refreshTokenEnc: null,
      refreshTokenExpiresAt: null,
      widgetLastSeenAt: null,
    },
  });
}

export function buildShopifyPolicyContext(
  policies: ShopifyShopPolicy[],
  maxTotalChars = 6_000,
): string {
  const sections: string[] = [];
  let used = 0;

  for (const policy of policies) {
    const body = policyBodyToPlainText(policy.body ?? "", 2_000);
    if (!body) continue;
    const section = `${policy.title}: ${body}`;
    if (used + section.length > maxTotalChars) break;
    sections.push(section);
    used += section.length;
  }

  return sections.join("\n\n");
}

/** Reads a decrypted refresh token only for lifecycle cleanup bookkeeping. */
export function hasUsableToken(store: Pick<ShopifyStore, "accessTokenEnc" | "uninstalledAt">): boolean {
  if (store.uninstalledAt !== null) return false;
  if (!store.accessTokenEnc) return false;
  try {
    decryptToken(store.accessTokenEnc);
    return true;
  } catch {
    return false;
  }
}
