import type { NextRequest } from "next/server";

import {
  denyIfOriginNotAllowed,
  isWidgetTokenRequired,
} from "@/lib/agent-security/widget-access";
import { prisma } from "@/lib/db/prisma";
import { getOrgPrismaId } from "@/lib/server/organization";

export const WIDGET_SESSION_CHANNELS = ["WEB_CHAT", "SHOPIFY"] as const;

export type WidgetSessionAgent = {
  id: string;
  orgId: string;
  name: string;
};

export type WidgetSessionAccess =
  | { ok: true; agent: WidgetSessionAgent }
  | { ok: false; status: 401 | 403 | 404 | 429; error: string };

/**
 * Verifies that a widget/interactive-payload request may act on this agent and
 * session: owner preview, widget token, channel enablement, and origin allowlist.
 */
export async function authorizeWidgetSession(input: {
  req: NextRequest;
  agentId: string;
  widgetToken?: string;
  sessionId: string;
}): Promise<WidgetSessionAccess> {
  const { req, agentId, widgetToken, sessionId } = input;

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

  // Storefront sessions are bound to a Shopify store at creation time. Their
  // widget runs on the app origin, so the web-chat hostname allowlist (meant
  // for the merchant's own site) does not apply.
  const shopifyConversation = await prisma.shopifyConversation.findUnique({
    where: { sessionId },
    select: { store: { select: { agentId: true, orgId: true, uninstalledAt: true } } },
  });
  const isShopifySession =
    shopifyConversation?.store.agentId === agent.id &&
    shopifyConversation.store.orgId === agent.orgId &&
    shopifyConversation.store.uninstalledAt === null;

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

    if (isShopifySession) {
      const shopifyChannel = agent.channels.find((c) => c.channel === "SHOPIFY");
      if (!shopifyChannel?.enabled) {
        return {
          ok: false,
          status: 403,
          error: "Shopify is not enabled for this agent",
        };
      }
    } else {
      const webChatChannel = agent.channels.find((c) => c.channel === "WEB_CHAT");
      if (!webChatChannel?.enabled) {
        return {
          ok: false,
          status: 403,
          error: "Web chat is not enabled for this agent",
        };
      }

      const originDenial = denyIfOriginNotAllowed(req.headers, agent.allowedHostnames);
      if (originDenial) {
        return { ok: false, status: originDenial.status, error: originDenial.error };
      }
    }
  }

  return {
    ok: true,
    agent: { id: agent.id, orgId: agent.orgId, name: agent.name },
  };
}
