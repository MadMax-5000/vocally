import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { authorizeWebChatRequest } from "@/lib/agent-security/web-chat-access";
import {
  handleAgentChatMessage,
  createAgentChatSseStream,
  type ShopifyChatBinding,
} from "@/lib/api/agent-chat-handler";
import { buildShopifyStorefrontContext } from "@/lib/shopify/context";

const chatRequestSchema = z.object({
  agentId: z.string().min(1),
  widgetToken: z.string().min(1).optional(),
  sessionId: z.string().nullable().optional(),
  visitorId: z.string().min(8).max(64).optional(),
  message: z.string().min(1).max(4000),
  deployment: z.enum(["widget", "help"]).optional(),
  context: z.string().max(500).optional(),
  stream: z.boolean().optional(),
  /** Storefront requests: the *.myshopify.com domain. */
  shop: z.string().max(120).optional(),
  /** Storefront requests: short-lived signed context issued by the app proxy. */
  shopCtx: z.string().max(6000).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = chatRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "Invalid request", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const {
      agentId,
      widgetToken,
      sessionId: existingSessionId,
      visitorId,
      message,
      deployment = "widget",
      context,
      stream: wantStream = false,
      shop,
      shopCtx,
    } = parsed.data;

    const access = await authorizeWebChatRequest({
      req,
      agentId,
      widgetToken,
      deployment,
      shop,
      widgetContext: shopCtx,
    });
    if (!access.ok) {
      return NextResponse.json(
        { success: false, error: access.error },
        { status: access.status },
      );
    }

    const { orgId } = access;

    let channel: "SHOPIFY" | undefined;
    let extraContext: string | undefined;
    let shopifyBinding: ShopifyChatBinding | undefined;

    if (access.shopify) {
      if (!visitorId) {
        return NextResponse.json(
          { success: false, error: "Missing visitor id" },
          { status: 400 },
        );
      }

      const { store, ctx } = access.shopify;
      channel = "SHOPIFY";
      extraContext = buildShopifyStorefrontContext({ store, ctx });
      shopifyBinding = {
        storeId: store.id,
        visitorId,
        customerId: ctx.customerId ?? null,
        email: ctx.email ?? null,
        cartToken: null,
        productHandle: ctx.productHandle ?? null,
      };
    }

    if (wantStream) {
      const streamed = await createAgentChatSseStream({
        orgId,
        agentId,
        sessionId: existingSessionId,
        message,
        visitorId,
        deployment,
        context,
        channel,
        extraContext,
        shopify: shopifyBinding,
      });

      if (!streamed.ok) {
        return NextResponse.json(
          { success: false, error: streamed.error.message },
          { status: streamed.error.status },
        );
      }

      return new Response(streamed.stream, {
        headers: {
          "Content-Type": "text/event-stream; charset=utf-8",
          "Cache-Control": "no-cache, no-transform",
          Connection: "keep-alive",
          "X-Accel-Buffering": "no",
        },
      });
    }

    const result = await handleAgentChatMessage({
      orgId,
      agentId,
      sessionId: existingSessionId,
      message,
      visitorId,
      deployment,
      context,
      channel,
      extraContext,
      shopify: shopifyBinding,
    });

    if (!result.ok) {
      return NextResponse.json(
        { success: false, error: result.error.message },
        { status: result.error.status },
      );
    }

    return NextResponse.json({ success: true, data: result.data });
  } catch {
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
