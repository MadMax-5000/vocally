"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { getAppOrigin } from "@/lib/app-url";
import { prisma } from "@/lib/db/prisma";
import { logServerError } from "@/lib/logger";
import { getOrgPrismaId } from "@/lib/server/organization";

import {
  SHOPIFY_SHOP_DOMAIN_PATTERN,
  getShopifyClientId,
  getShopifyClientSecret,
  getShopifyScopes,
  shopifyAuthorizeUrl,
  shopifyThemeEditorEmbedUrl,
} from "@/lib/shopify/constants";
import { signShopifyOAuthState } from "@/lib/shopify/oauth-state";
import { fetchShopPolicies } from "@/lib/shopify/queries";
import {
  buildShopifyPolicyContext,
  getShopifyStoreForAgent,
  markShopifyStoreError,
  toShopifyStoreSettings,
  type ShopifyStoreSettings,
} from "@/lib/shopify/store-service";

export type ShopifySettings = ShopifyStoreSettings & {
  /** Environment is missing client id/secret — the connect button must be disabled. */
  configured: boolean;
  /** Deep link that opens the theme editor on the app embed activation panel. */
  themeActivationUrl: string | null;
  /** Theme app extension handle, matching `shopify/extensions/*` and the toml file. */
  themeExtensionHandle: string;
};

const THEME_EXTENSION_HANDLE = "anselio-storefront";

export async function emptyShopifySettings(): Promise<ShopifySettings> {
  return {
    ...toShopifyStoreSettings(null),
    configured: Boolean(getShopifyClientId() && getShopifyClientSecret()),
    themeActivationUrl: null,
    themeExtensionHandle: THEME_EXTENSION_HANDLE,
  };
}

async function loadOwnedAgent(agentId: string): Promise<
  | { ok: true; agent: { id: string; orgId: string; widgetToken: string | null } }
  | { ok: false; error: string }
> {
  const dbOrgId = await getOrgPrismaId();
  if (!dbOrgId) return { ok: false, error: "Unauthorized" };

  const agent = await prisma.agent.findFirst({
    where: { id: agentId, orgId: dbOrgId },
    select: { id: true, orgId: true, widgetToken: true },
  });
  if (!agent) return { ok: false, error: "Agent not found" };
  return { ok: true, agent };
}

export async function getShopifySettings(
  agentId: string,
): Promise<{ success: true; data: ShopifySettings } | { success: false; error: string }> {
  try {
    const owned = await loadOwnedAgent(agentId);
    if (!owned.ok) return { success: false, error: owned.error };

    const store = await getShopifyStoreForAgent(agentId);
    return {
      success: true,
      data: {
        ...toShopifyStoreSettings(store),
        configured: Boolean(getShopifyClientId() && getShopifyClientSecret()),
        themeActivationUrl: store
          ? shopifyThemeEditorEmbedUrl(store.shopDomain, THEME_EXTENSION_HANDLE)
          : null,
        themeExtensionHandle: THEME_EXTENSION_HANDLE,
      },
    };
  } catch (err) {
    logServerError("shopify_settings_load_failed", { agentId, message: err instanceof Error ? err.message : String(err) });
    return { success: false, error: "Failed to load Shopify settings" };
  }
}

const connectSchema = z.object({
  shopDomain: z
    .string()
    .trim()
    .min(4)
    .max(120)
    .transform((value) =>
      value
        .toLowerCase()
        .replace(/^https?:\/\//, "")
        .replace(/\/.*$/, ""),
    )
    .refine((value) => SHOPIFY_SHOP_DOMAIN_PATTERN.test(value), {
      message: "Enter the store's *.myshopify.com domain",
    }),
});

/**
 * Returns the Shopify authorize URL. The merchant is redirected there, approves
 * the scopes, and Shopify sends them back to /api/shopify/callback.
 */
export async function startShopifyConnect(
  agentId: string,
  input: { shopDomain: string },
): Promise<{ success: true; data: { authorizeUrl: string } } | { success: false; error: string }> {
  try {
    const owned = await loadOwnedAgent(agentId);
    if (!owned.ok) return { success: false, error: owned.error };

    const clientId = getShopifyClientId();
    if (!clientId || !getShopifyClientSecret()) {
      return {
        success: false,
        error: "Shopify is not configured on this Anselio instance (missing client credentials)",
      };
    }

    const parsed = connectSchema.safeParse(input);
    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message ?? "Invalid shop domain",
      };
    }

    const shopDomain = parsed.data.shopDomain;

    // A store can only answer for one agent: block duplicate live bindings up
    // front. Stale (uninstalled) rows are handed over after OAuth succeeds.
    const existing = await prisma.shopifyStore.findUnique({
      where: { shopDomain },
      select: { agentId: true, orgId: true, uninstalledAt: true },
    });
    if (existing && existing.agentId !== agentId && existing.uninstalledAt === null) {
      return {
        success: false,
        error:
          existing.orgId === owned.agent.orgId
            ? "This store is already connected to another agent in your workspace"
            : "This store is already connected to an Anselio agent",
      };
    }

    const state = signShopifyOAuthState({
      shop: shopDomain,
      agentId,
      orgId: owned.agent.orgId,
    });

    const authorizeUrl = shopifyAuthorizeUrl({
      shopDomain,
      clientId,
      scopes: getShopifyScopes(),
      redirectUri: `${getAppOrigin()}/api/shopify/callback`,
      state,
    });

    return { success: true, data: { authorizeUrl } };
  } catch (err) {
    logServerError("shopify_connect_start_failed", { agentId, message: err instanceof Error ? err.message : String(err) });
    return { success: false, error: "Failed to start the Shopify connection" };
  }
}

const updateSchema = z.object({
  autoReplyEnabled: z.boolean().optional(),
  productsEnabled: z.boolean().optional(),
  ordersEnabled: z.boolean().optional(),
  refreshPolicies: z.boolean().optional(),
});

export async function updateShopifySettings(
  agentId: string,
  input: z.infer<typeof updateSchema>,
): Promise<{ success: true; data: ShopifySettings } | { success: false; error: string }> {
  try {
    const owned = await loadOwnedAgent(agentId);
    if (!owned.ok) return { success: false, error: owned.error };

    const parsed = updateSchema.safeParse(input);
    if (!parsed.success) return { success: false, error: "Invalid request" };

    const store = await getShopifyStoreForAgent(agentId);
    if (!store) return { success: false, error: "No Shopify store is connected" };

    const { refreshPolicies, ...toggles } = parsed.data;

    await prisma.shopifyStore.update({
      where: { id: store.id },
      data: {
        ...(toggles.autoReplyEnabled !== undefined
          ? { autoReplyEnabled: toggles.autoReplyEnabled }
          : {}),
        ...(toggles.productsEnabled !== undefined
          ? { productsEnabled: toggles.productsEnabled }
          : {}),
        ...(toggles.ordersEnabled !== undefined
          ? { ordersEnabled: toggles.ordersEnabled }
          : {}),
      },
    });

    if (refreshPolicies) {
      try {
        const policies = await fetchShopPolicies(store);
        await prisma.shopifyStore.update({
          where: { id: store.id },
          data: {
            policyContext: buildShopifyPolicyContext(policies) || null,
            policyCachedAt: new Date(),
          },
        });
      } catch (err) {
        await markShopifyStoreError(
          store.id,
          err instanceof Error ? err.message : "Failed to refresh policies",
        );
        return { success: false, error: "Could not refresh store policies" };
      }
    }

    revalidatePath(`/dashboard/agents/${agentId}/deploy/shopify`);
    const refreshed = await getShopifyStoreForAgent(agentId);
    return {
      success: true,
      data: {
        ...toShopifyStoreSettings(refreshed),
        configured: Boolean(getShopifyClientId() && getShopifyClientSecret()),
        themeActivationUrl: refreshed
          ? shopifyThemeEditorEmbedUrl(refreshed.shopDomain, THEME_EXTENSION_HANDLE)
          : null,
        themeExtensionHandle: THEME_EXTENSION_HANDLE,
      },
    };
  } catch (err) {
    logServerError("shopify_settings_update_failed", { agentId, message: err instanceof Error ? err.message : String(err) });
    return { success: false, error: "Failed to update Shopify settings" };
  }
}

export async function disconnectShopify(
  agentId: string,
): Promise<{ success: true } | { success: false; error: string }> {
  try {
    const owned = await loadOwnedAgent(agentId);
    if (!owned.ok) return { success: false, error: owned.error };

    const store = await getShopifyStoreForAgent(agentId);
    if (!store) return { success: true };

    await prisma.$transaction([
      prisma.shopifyStore.update({
        where: { id: store.id },
        data: {
          uninstalledAt: new Date(),
          accessTokenEnc: "",
          accessTokenExpiresAt: null,
          refreshTokenEnc: null,
          refreshTokenExpiresAt: null,
          widgetLastSeenAt: null,
          lastError: null,
          lastErrorAt: null,
        },
      }),
      prisma.agentChannel.updateMany({
        where: { agentId, channel: "SHOPIFY" },
        data: { enabled: false },
      }),
    ]);

    revalidatePath(`/dashboard/agents/${agentId}/deploy/shopify`);
    revalidatePath(`/dashboard/agents/${agentId}`);
    return { success: true };
  } catch (err) {
    logServerError("shopify_disconnect_failed", { agentId, message: err instanceof Error ? err.message : String(err) });
    return { success: false, error: "Failed to disconnect Shopify" };
  }
}

/** Marks the channel enabled for the agent (used by the OAuth callback). */
export async function enableShopifyChannel(agentId: string): Promise<void> {
  await prisma.agentChannel.upsert({
    where: { agentId_channel: { agentId, channel: "SHOPIFY" } },
    create: { agentId, channel: "SHOPIFY", enabled: true },
    update: { enabled: true },
  });
}
