import { NextRequest, NextResponse } from "next/server";

import { getAppOrigin } from "@/lib/app-url";
import { prisma } from "@/lib/db/prisma";
import { logServerWarning } from "@/lib/logger";
import {
  SHOPIFY_SHOP_DOMAIN_PATTERN,
  getShopifyClientSecret,
} from "@/lib/shopify/constants";
import { fetchCustomerEmail } from "@/lib/shopify/queries";
import { markShopifyWidgetSeen } from "@/lib/shopify/store-service";
import { signShopifyWidgetContext, verifyShopifyAppProxySignature } from "@/lib/shopify/verify";
import { getAgentChannel, resolveWebChatWidgetSettings } from "@/lib/deploy/web-chat-config";

export const runtime = "nodejs";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, max-age=0",
  "Content-Type": "application/json; charset=utf-8",
} as const;

/**
 * Shopify app proxy endpoint (`/apps/anselio/config` on the storefront).
 * Shopify signs the query string and adds `logged_in_customer_id`, so this is
 * the only trusted source of storefront identity for the widget.
 */
export async function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  const clientSecret = getShopifyClientSecret();
  if (!clientSecret) {
    return NextResponse.json({ enabled: false, reason: "not_configured" }, { status: 503, headers: NO_STORE_HEADERS });
  }

  if (!verifyShopifyAppProxySignature(params, clientSecret)) {
    logServerWarning("shopify_proxy_signature_invalid", {
      shop: params.get("shop") ?? "unknown",
    });
    return NextResponse.json(
      { enabled: false, reason: "invalid_signature" },
      { status: 401, headers: NO_STORE_HEADERS },
    );
  }

  const shopDomain = (params.get("shop") ?? "").trim().toLowerCase();
  if (!SHOPIFY_SHOP_DOMAIN_PATTERN.test(shopDomain)) {
    return NextResponse.json(
      { enabled: false, reason: "invalid_shop" },
      { status: 400, headers: NO_STORE_HEADERS },
    );
  }

  const store = await prisma.shopifyStore.findUnique({ where: { shopDomain } });
  if (!store || store.uninstalledAt !== null || !store.accessTokenEnc) {
    return NextResponse.json(
      { enabled: false, reason: "not_installed" },
      { status: 200, headers: NO_STORE_HEADERS },
    );
  }

  const agent = await prisma.agent.findUnique({
    where: { id: store.agentId },
    include: { channels: true },
  });
  if (!agent || agent.status !== "ACTIVE" || agent.visibility !== "PUBLIC") {
    return NextResponse.json(
      { enabled: false, reason: "agent_unavailable" },
      { status: 200, headers: NO_STORE_HEADERS },
    );
  }

  const shopifyChannel = getAgentChannel(agent.channels, "SHOPIFY");
  if (!shopifyChannel?.enabled || !store.autoReplyEnabled) {
    return NextResponse.json(
      { enabled: false, reason: "disabled" },
      { status: 200, headers: NO_STORE_HEADERS },
    );
  }

  const rawCustomerId = params.get("logged_in_customer_id")?.trim() || null;
  const email = rawCustomerId
    ? await fetchCustomerEmail(
        {
          id: store.id,
          shopDomain: store.shopDomain,
          accessTokenEnc: store.accessTokenEnc,
          accessTokenExpiresAt: store.accessTokenExpiresAt,
          refreshTokenEnc: store.refreshTokenEnc,
          refreshTokenExpiresAt: store.refreshTokenExpiresAt,
        },
        rawCustomerId,
      )
    : null;

  const ctx = signShopifyWidgetContext({
    shop: shopDomain,
    customerId: rawCustomerId,
    email,
  });

  const settings = resolveWebChatWidgetSettings(agent.name, agent.welcomeMessage, agent.channels);

  await markShopifyWidgetSeen(store.id, store.widgetLastSeenAt);

  return NextResponse.json(
    {
      enabled: true,
      appUrl: getAppOrigin(),
      agentId: agent.id,
      widgetToken: agent.widgetToken,
      shop: shopDomain,
      ctx,
      appearance: settings.appearance,
      primaryColor: settings.primaryColor,
      bubbleColor: settings.bubbleColor,
      title: settings.displayName,
      welcome: settings.welcomeMessage,
      placeholder: settings.placeholder,
      suggestedMessages: settings.suggestedMessagesAction.enabled
        ? settings.suggestedMessagesAction.staticStarters
        : [],
    },
    { status: 200, headers: NO_STORE_HEADERS },
  );
}
