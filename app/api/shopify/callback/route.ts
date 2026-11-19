import { NextRequest, NextResponse } from "next/server";

import { getAppOrigin } from "@/lib/app-url";
import { encryptToken } from "@/lib/crypto/token-encryption";
import { prisma } from "@/lib/db/prisma";
import { logServerError, logServerWarning } from "@/lib/logger";
import { enableShopifyChannel } from "@/lib/actions/shopify";
import {
  SHOPIFY_REQUIRED_SCOPES,
  SHOPIFY_SHOP_DOMAIN_PATTERN,
  getShopifyClientSecret,
} from "@/lib/shopify/constants";
import { exchangeAuthorizationCode } from "@/lib/shopify/auth";
import { verifyShopifyOAuthHmac } from "@/lib/shopify/verify";
import { verifyShopifyOAuthState } from "@/lib/shopify/oauth-state";
import {
  fetchGrantedScopes,
  fetchShopInfo,
  fetchShopPolicies,
  registerWebhook,
  type ShopifyWebhookTopic,
} from "@/lib/shopify/queries";
import {
  buildShopifyPolicyContext,
  upsertShopifyStore,
} from "@/lib/shopify/store-service";

export const runtime = "nodejs";

const WEBHOOK_TOPICS: ShopifyWebhookTopic[] = [
  "APP_UNINSTALLED",
  "ORDERS_CREATE",
  "ORDERS_FULFILLED",
];

function redirectToDeploy(agentId: string, params: Record<string, string>): NextResponse {
  const url = new URL(`/dashboard/agents/${agentId}/deploy/shopify`, getAppOrigin());
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }
  return NextResponse.redirect(url);
}

export async function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  const shop = params.get("shop")?.trim().toLowerCase() ?? "";
  const code = params.get("code");
  const state = params.get("state");

  const clientSecret = getShopifyClientSecret();
  if (!clientSecret) {
    return new NextResponse("Shopify is not configured", { status: 503 });
  }

  if (!SHOPIFY_SHOP_DOMAIN_PATTERN.test(shop)) {
    return new NextResponse("Invalid shop domain", { status: 400 });
  }

  if (!verifyShopifyOAuthHmac(params, clientSecret)) {
    logServerWarning("shopify_oauth_hmac_invalid", { shop });
    return new NextResponse("Invalid OAuth signature", { status: 401 });
  }

  const verifiedState = verifyShopifyOAuthState(state);
  if (!verifiedState || verifiedState.shop !== shop) {
    return new NextResponse("Invalid or expired OAuth state", { status: 401 });
  }

  if (!code) {
    // The merchant declined the install.
    return redirectToDeploy(verifiedState.agentId, { shopify: "cancelled" });
  }

  const agent = await prisma.agent.findFirst({
    where: { id: verifiedState.agentId, orgId: verifiedState.orgId },
    select: { id: true, orgId: true },
  });
  if (!agent) {
    return new NextResponse("Agent not found", { status: 404 });
  }

  try {
    const tokens = await exchangeAuthorizationCode({ shopDomain: shop, code });

    const authFields = {
      id: `install:${shop}`,
      shopDomain: shop,
      accessTokenEnc: encryptToken(tokens.accessToken),
      accessTokenExpiresAt: tokens.accessTokenExpiresAt,
      refreshTokenEnc: tokens.refreshToken ? encryptToken(tokens.refreshToken) : null,
      refreshTokenExpiresAt: tokens.refreshTokenExpiresAt,
    };

    // Expiring-token exchanges return `scope`; older responses do not, so fall
    // back to the granted-scope query before deciding the install is unusable.
    const grantedScopes =
      tokens.scopes.length > 0
        ? tokens.scopes
        : await fetchGrantedScopes(authFields).catch(() => []);
    const missing = SHOPIFY_REQUIRED_SCOPES.filter(
      (scope) => !grantedScopes.includes(scope),
    );
    if (missing.length > 0) {
      logServerWarning("shopify_oauth_missing_scopes", {
        shop,
        agentId: agent.id,
        missing: missing.join(","),
      });
      return redirectToDeploy(agent.id, {
        shopify: "error",
        reason: "missing_scopes",
      });
    }

    const shopInfo = await fetchShopInfo(authFields);
    const policies = await fetchShopPolicies(authFields).catch(() => []);

    // The merchant just proved store ownership through OAuth, so a stale row
    // from a previous uninstall may be handed over to this agent. Live
    // connections are blocked earlier in startShopifyConnect.
    const previous = await prisma.shopifyStore.findUnique({
      where: { shopDomain: shop },
      select: { id: true, agentId: true, uninstalledAt: true },
    });
    if (previous && previous.agentId !== agent.id && previous.uninstalledAt !== null) {
      await prisma.shopifyStore.delete({ where: { id: previous.id } });
    }

    const store = await upsertShopifyStore({
      orgId: agent.orgId,
      agentId: agent.id,
      shopDomain: shop,
      shopId: shopInfo.id,
      shopName: shopInfo.name,
      shopEmail: shopInfo.email,
      planName: shopInfo.plan?.displayName ?? null,
      currencyCode: shopInfo.currencyCode ?? null,
      countryCode: shopInfo.billingAddress?.countryCodeV2 ?? null,
      primaryDomain: shopInfo.primaryDomain?.host ?? null,
      tokens,
    });

    await prisma.shopifyStore.update({
      where: { id: store.id },
      data: {
        policyContext: buildShopifyPolicyContext(policies) || null,
        policyCachedAt: new Date(),
      },
    });

    await enableShopifyChannel(agent.id);

    const webhookUrl = `${getAppOrigin()}/api/shopify/webhooks`;
    const storeAuth = {
      id: store.id,
      shopDomain: shop,
      accessTokenEnc: store.accessTokenEnc,
      accessTokenExpiresAt: store.accessTokenExpiresAt,
      refreshTokenEnc: store.refreshTokenEnc,
      refreshTokenExpiresAt: store.refreshTokenExpiresAt,
    };

    await Promise.all(
      WEBHOOK_TOPICS.map(async (topic) => {
        try {
          await registerWebhook({ store: storeAuth, topic, callbackUrl: webhookUrl });
        } catch (err) {
          logServerWarning("shopify_webhook_register_failed", {
            shop,
            topic,
            message: err instanceof Error ? err.message : String(err),
          });
        }
      }),
    );

    return redirectToDeploy(agent.id, { shopify: "connected" });
  } catch (err) {
    logServerError("shopify_oauth_callback_failed", {
      shop,
      agentId: agent.id,
      message: err instanceof Error ? err.message : String(err),
    });
    return redirectToDeploy(agent.id, { shopify: "error" });
  }
}
