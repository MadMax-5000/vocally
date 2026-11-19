import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/lib/db/prisma";
import { logServerWarning } from "@/lib/logger";
import { getShopifyClientSecret } from "@/lib/shopify/constants";
import { verifyShopifyWebhookHmac } from "@/lib/shopify/verify";

export const runtime = "nodejs";

type ShopifyWebhookPayload = {
  id?: number | string;
  shop_id?: number | string;
  shop_domain?: string;
  customer?: {
    id?: number | string;
    email?: string | null;
  };
};

type CustomerRef = { customerId: string | null; email: string | null };

function customerRefs(payload: ShopifyWebhookPayload): CustomerRef[] {
  const numeric = payload.customer?.id;
  const email = payload.customer?.email?.trim().toLowerCase() || null;
  const refs: CustomerRef[] = [];
  if (numeric !== undefined && numeric !== null) {
    const raw = String(numeric);
    refs.push({ customerId: raw, email });
    refs.push({ customerId: `gid://shopify/Customer/${raw}`, email });
  }
  if (email) refs.push({ customerId: null, email });
  return refs;
}

/** Deletes every trace of one shopper's storefront conversations for a store. */
async function redactCustomer(storeId: string, payload: ShopifyWebhookPayload): Promise<void> {
  const refs = customerRefs(payload);
  if (refs.length === 0) return;

  const conversations = await prisma.shopifyConversation.findMany({
    where: {
      storeId,
      OR: refs.map((ref) => ({
        ...(ref.customerId ? { customerId: ref.customerId } : {}),
        ...(ref.email ? { email: ref.email } : {}),
      })),
    },
    select: { id: true, sessionId: true },
  });

  const sessionIds = conversations.map((c) => c.sessionId);
  if (sessionIds.length === 0) return;

  await prisma.$transaction([
    prisma.message.deleteMany({ where: { sessionId: { in: sessionIds } } }),
    prisma.shopifyConversation.deleteMany({
      where: { id: { in: conversations.map((c) => c.id) } },
    }),
    prisma.session.deleteMany({ where: { id: { in: sessionIds } } }),
  ]);
}

/**
 * Shopify webhooks. Signature is the base64 `X-Shopify-Hmac-Sha256` over the
 * exact raw body with the app's client secret — never parse before verifying.
 */
export async function POST(req: NextRequest) {
  const clientSecret = getShopifyClientSecret();
  if (!clientSecret) {
    return new NextResponse("Shopify is not configured", { status: 503 });
  }

  const rawBody = await req.text();
  const hmac = req.headers.get("x-shopify-hmac-sha256");
  if (!verifyShopifyWebhookHmac({ rawBody, hmacHeader: hmac, clientSecret })) {
    logServerWarning("shopify_webhook_hmac_invalid", {
      topic: req.headers.get("x-shopify-topic") ?? "unknown",
    });
    return new NextResponse("Invalid signature", { status: 401 });
  }

  const topic = (req.headers.get("x-shopify-topic") ?? "").toLowerCase();
  const shopDomain = (req.headers.get("x-shopify-shop-domain") ?? "")
    .trim()
    .toLowerCase();

  let payload: ShopifyWebhookPayload = {};
  try {
    payload = rawBody ? (JSON.parse(rawBody) as ShopifyWebhookPayload) : {};
  } catch {
    payload = {};
  }

  try {
    if (topic === "app/uninstalled") {
      if (shopDomain) {
        const store = await prisma.shopifyStore.findUnique({
          where: { shopDomain },
          select: { id: true, agentId: true },
        });
        if (store) {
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
              },
            }),
            prisma.agentChannel.updateMany({
              where: { agentId: store.agentId, channel: "SHOPIFY" },
              data: { enabled: false },
            }),
          ]);
        }
      }
      return new NextResponse(null, { status: 200 });
    }

    if (topic === "customers/data_request") {
      // Anselio stores only the storefront chat transcript plus the shopper's
      // email/customer id. There is no other customer profile to export, and
      // the merchant is the data controller — acknowledge the request.
      logServerWarning("shopify_customers_data_request", { shopDomain });
      return new NextResponse(null, { status: 200 });
    }

    if (topic === "customers/redact") {
      if (shopDomain) {
        const store = await prisma.shopifyStore.findUnique({
          where: { shopDomain },
          select: { id: true },
        });
        if (store) await redactCustomer(store.id, payload);
      }
      return new NextResponse(null, { status: 200 });
    }

    if (topic === "shop/redact") {
      if (shopDomain) {
        await prisma.shopifyStore.deleteMany({ where: { shopDomain } });
      }
      return new NextResponse(null, { status: 200 });
    }

    // orders/* and anything else: acknowledged. Order-aware tooling reads the
    // live order from the Admin API, so no local projection is needed.
    return new NextResponse(null, { status: 200 });
  } catch (err) {
    logServerWarning("shopify_webhook_handler_failed", {
      topic: topic || "unknown",
      shopDomain,
      message: err instanceof Error ? err.message : String(err),
    });
    // 500 makes Shopify retry, which is what we want for transient failures.
    return new NextResponse("Handler error", { status: 500 });
  }
}
