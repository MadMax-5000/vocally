"use server";

import { revalidatePath } from "next/cache";
import { AgentStatus, AgentVisibility } from "@prisma/client";

import { prisma } from "@/lib/db/prisma";
import { isZernioConfigured } from "@/lib/deploy/whatsapp-config";
import { getOrgPrismaId } from "@/lib/server/organization";

export type AgentWhatsAppSettings = {
  platformConfigured: boolean;
  connection: {
    id: string;
    accountId: string;
    handle: string | null;
    connectedAt: Date;
  } | null;
  readiness: {
    channelEnabled: boolean;
    agentActive: boolean;
    agentPublic: boolean;
    connectionOnline: boolean;
    platformConfigured: boolean;
  };
};

export async function emptyAgentWhatsAppSettings(): Promise<AgentWhatsAppSettings> {
  const platformConfigured = isZernioConfigured();
  return {
    platformConfigured,
    connection: null,
    readiness: {
      channelEnabled: false,
      agentActive: false,
      agentPublic: false,
      connectionOnline: false,
      platformConfigured,
    },
  };
}

function revalidateWhatsAppDeploy(agentId: string) {
  revalidatePath(`/dashboard/agents/${agentId}/deploy/whatsapp`);
  revalidatePath(`/dashboard/agents/${agentId}`);
}

export async function getAgentWhatsAppSettings(agentId: string): Promise<
  | { success: true; data: AgentWhatsAppSettings }
  | { success: false; error: string }
> {
  try {
    const orgId = await getOrgPrismaId();
    if (!orgId) return { success: false, error: "Unauthorized" };

    const agent = await prisma.agent.findFirst({
      where: { id: agentId, orgId },
      select: {
        id: true,
        status: true,
        visibility: true,
        channels: { where: { channel: "WHATSAPP" }, select: { enabled: true } },
      },
    });
    if (!agent) return { success: false, error: "Agent not found" };

    const connection = await prisma.zernioChannel.findFirst({
      where: { orgId, agentId, channelType: "WHATSAPP" },
      select: {
        id: true,
        accountId: true,
        platformUsername: true,
        connectedAt: true,
      },
    });

    const channelEnabled = agent.channels.some((c) => c.enabled);
    const platformConfigured = isZernioConfigured();
    const connectionOnline = Boolean(connection);

    return {
      success: true,
      data: {
        platformConfigured,
        connection: connection
          ? {
              id: connection.id,
              accountId: connection.accountId,
              handle: connection.platformUsername,
              connectedAt: connection.connectedAt,
            }
          : null,
        readiness: {
          channelEnabled,
          agentActive: agent.status === AgentStatus.ACTIVE,
          agentPublic: agent.visibility === AgentVisibility.PUBLIC,
          connectionOnline,
          platformConfigured,
        },
      },
    };
  } catch {
    return { success: false, error: "Could not load WhatsApp settings" };
  }
}

export async function disconnectWhatsAppForAgent(
  agentId: string,
): Promise<{ success: true } | { success: false; error: string }> {
  try {
    const orgId = await getOrgPrismaId();
    if (!orgId) return { success: false, error: "Unauthorized" };

    const agent = await prisma.agent.findFirst({
      where: { id: agentId, orgId },
      select: { id: true },
    });
    if (!agent) return { success: false, error: "Agent not found" };

    await prisma.zernioChannel.deleteMany({
      where: { orgId, agentId, channelType: "WHATSAPP" },
    });

    await prisma.agentChannel.updateMany({
      where: { agentId, channel: "WHATSAPP" },
      data: { enabled: false },
    });

    revalidateWhatsAppDeploy(agentId);
    return { success: true };
  } catch {
    return { success: false, error: "Could not disconnect WhatsApp" };
  }
}
