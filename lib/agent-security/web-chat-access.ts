import type { NextRequest } from "next/server";
import type { ShopifyStore } from "@prisma/client";

import { getAgentChannel, parseWebChatConfig } from "@/lib/deploy/web-chat-config";
import { prisma } from "@/lib/db/prisma";
import { getOrgPrismaId } from "@/lib/server/organization";
import {
  SHOPIFY_SHOP_DOMAIN_PATTERN,
  getShopifyClientSecret,
} from "@/lib/shopify/constants";
import {
  verifyShopifyWidgetContext,
  type ShopifyWidgetContext,
} from "@/lib/shopify/verify";

import {
  denyIfChatRateLimited,
  denyIfOriginNotAllowed,
  isWidgetTokenRequired,
  resolveWidgetChatRateLimit,
} from "./widget-access";

export type WebChatDeployment = "widget" | "help";

export type ShopifyChatAccess = {
  store: ShopifyStore;
  ctx: ShopifyWidgetContext;
};

export type WebChatAccessResult =
  | { ok: true; orgId: string; shopify?: ShopifyChatAccess }
  | { ok: false; status: 400 | 401 | 403 | 404 | 429; error: string };

/**
 * Shared access gate for public web-chat endpoints (messages + history).
 * Mirrors the original /api/chat checks so history cannot bypass token,
 * visibility, origin, help-page, or rate-limit enforcement.
 *
 * When `shop` is supplied the request must come from a connected Shopify
 * storefront: the signed widget context must match the shop, the store must be
 * bound to this exact agent, and the SHOPIFY channel must be enabled.
 */
export async function authorizeWebChatRequest(input: {
  req: NextRequest;
  agentId: string;
  widgetToken?: string | null;
  deployment?: WebChatDeployment;
  shop?: string | null;
  widgetContext?: string | null;
}): Promise<WebChatAccessResult> {
  const { req, agentId, widgetToken, deployment = "widget", shop, widgetContext } = input;

  const shopDomain = shop?.trim().toLowerCase() ?? null;
  const isShopifyRequest = Boolean(shopDomain);

  if (shopDomain && !SHOPIFY_SHOP_DOMAIN_PATTERN.test(shopDomain)) {
    return { ok: false, status: 400, error: "Invalid shop domain" };
  }
  if (shopDomain && !getShopifyClientSecret()) {
    return { ok: false, status: 403, error: "Shopify is not configured" };
  }

  const agent = await prisma.agent.findUnique({
    where: { id: agentId },
    include: {
      org: { select: { id: true } },
      channels: { where: { channel: { in: ["WEB_CHAT", "SHOPIFY"] } } },
    },
  });

  if (!agent) {
    return { ok: false, status: 404, error: "Agent not found" };
  }

  const dbOrgId = await getOrgPrismaId();
  const isOwnerPreview = !!dbOrgId && agent.orgId === dbOrgId;

  if (!isOwnerPreview) {
    if (isWidgetTokenRequired(agent.id, isOwnerPreview, agent.widgetToken)) {
      if (!widgetToken || agent.widgetToken !== widgetToken) {
        return { ok: false, status: 401, error: "Invalid widget token" };
      }
    }

    if (agent.visibility !== "PUBLIC" || agent.status !== "ACTIVE") {
      return { ok: false, status: 403, error: "Agent not available" };
    }

    if (isShopifyRequest && shopDomain) {
      const ctx = verifyShopifyWidgetContext(widgetContext, shopDomain);
      if (!ctx) {
        return {
          ok: false,
          status: 401,
          error: "Invalid or expired Shopify storefront context",
        };
      }

      const store = await prisma.shopifyStore.findUnique({
        where: { shopDomain },
      });

      if (
        !store ||
        store.agentId !== agent.id ||
        store.orgId !== agent.orgId ||
        store.uninstalledAt !== null ||
        !store.accessTokenEnc
      ) {
        return {
          ok: false,
          status: 403,
          error: "This store is not connected to this agent",
        };
      }

      if (!store.autoReplyEnabled) {
        return {
          ok: false,
          status: 403,
          error: "Automatic replies are turned off for this store",
        };
      }

      const shopifyChannel = getAgentChannel(agent.channels, "SHOPIFY");
      if (!shopifyChannel?.enabled) {
        return {
          ok: false,
          status: 403,
          error: "Shopify is not enabled for this agent",
        };
      }

      const rateDenial = denyIfChatRateLimited(
        req.headers,
        agent.id,
        resolveWidgetChatRateLimit(agent.id, agent.chatRateLimitPerMinute),
      );
      if (rateDenial) {
        return { ok: false, status: rateDenial.status, error: rateDenial.error };
      }

      return {
        ok: true,
        orgId: agent.org.id,
        shopify: { store, ctx },
      };
    }

    const webChatChannel = agent.channels.find((c) => c.channel === "WEB_CHAT");
    if (!webChatChannel?.enabled) {
      return {
        ok: false,
        status: 403,
        error: "Web chat is not enabled for this agent",
      };
    }

    if (deployment === "help") {
      const config = parseWebChatConfig(webChatChannel.config);
      if (config.helpPage?.enabled === false) {
        return {
          ok: false,
          status: 403,
          error: "Help page is not enabled for this agent",
        };
      }
    }

    const originDenial = denyIfOriginNotAllowed(
      req.headers,
      agent.allowedHostnames,
    );
    if (originDenial) {
      return {
        ok: false,
        status: originDenial.status,
        error: originDenial.error,
      };
    }

    const rateDenial = denyIfChatRateLimited(
      req.headers,
      agent.id,
      resolveWidgetChatRateLimit(agent.id, agent.chatRateLimitPerMinute),
    );
    if (rateDenial) {
      return {
        ok: false,
        status: rateDenial.status,
        error: rateDenial.error,
      };
    }
  }

  return { ok: true, orgId: agent.org.id };
}
