"use server";

import { randomBytes } from "crypto";
import { revalidatePath } from "next/cache";
import { z } from "zod";

import { OTA_MESSAGING_ENABLED } from "@/lib/billing/plan-features";
import { getAppOrigin } from "@/lib/app-url";
import { prisma } from "@/lib/db/prisma";
import { logServerError } from "@/lib/logger";
import {
  disconnectRepullAccount as disconnectRepullAccountApi,
  createRepullConnectSession,
} from "@/lib/repull/client";
import {
  REPULL_SUPPORTED_CHANNELS,
  repullAllowedProvidersForScope,
  repullChannelForProvider,
} from "@/lib/repull/channels";
import {
  refreshRepullAgentAccounts,
  toRepullAccountView,
  type RepullAccountView,
} from "@/lib/repull/connect";
import { RepullError } from "@/lib/repull/errors";
import { ensureRepullWebhook, getRepullWebhookSecret } from "@/lib/repull/webhook-config";
import { getOrgPrismaId } from "@/lib/server/organization";

export type RepullSettings = {
  accounts: RepullAccountView[];
  autoReplyEnabled: boolean;
  escalationEmail: string | null;
  webhookConfigured: boolean;
  supportedChannels: Array<{ id: string; label: string }>;
};

export type RepullConnectScope = "airbnb" | "booking" | "ota";

const emailField = z.union([z.string().trim().email().max(320), z.literal("")]);

const updateRepullSettingsSchema = z.object({
  autoReplyEnabled: z.boolean().optional(),
  escalationEmail: emailField.optional(),
});

export type UpdateRepullSettingsInput = z.infer<
  typeof updateRepullSettingsSchema
>;

const startConnectSchema = z.object({
  scope: z.enum(["airbnb", "booking", "ota"]).default("ota"),
  locale: z.enum(["en", "fr"]).optional(),
});

function mapRepullError(err: unknown): string {
  if (err instanceof RepullError) {
    if (err.code === "account_conflict") return err.message;
    if (err.status === 401 || err.status === 403) {
      return "Repull rejected the request. Check the workspace API key.";
    }
    if (err.status === 429) {
      return "Repull rate limit reached. Wait a minute and try again.";
    }
    return err.message;
  }
  if (err instanceof Error && err.message.includes("TOKEN_ENCRYPTION_KEY")) {
    return "Server token encryption is not configured. Contact support.";
  }
  return "Could not reach Repull. Try again.";
}

async function requireAgent(
  agentId: string,
): Promise<
  | { agent: { id: string; orgId: string; plan: string } }
  | { error: string }
> {
  const orgId = await getOrgPrismaId();
  if (!orgId) return { error: "Unauthorized" };

  const agent = await prisma.agent.findFirst({
    where: { id: agentId, orgId },
    select: { id: true, orgId: true, org: { select: { plan: true } } },
  });
  if (!agent) return { error: "Agent not found" };

  return {
    agent: { id: agent.id, orgId: agent.orgId, plan: agent.org.plan },
  };
}

async function readSettings(
  agentId: string,
  orgId: string,
): Promise<RepullSettings> {
  const [accounts, settings] = await Promise.all([
    prisma.repullAccount.findMany({
      where: { agentId, orgId },
      orderBy: { connectedAt: "asc" },
    }),
    prisma.repullAgentSettings.findUnique({
      where: { agentId },
      select: { autoReplyEnabled: true, escalationEmail: true },
    }),
  ]);

  let webhookConfigured = false;
  try {
    webhookConfigured = Boolean(await getRepullWebhookSecret());
  } catch {
    webhookConfigured = false;
  }

  return {
    accounts: accounts.map(toRepullAccountView),
    autoReplyEnabled: settings?.autoReplyEnabled ?? true,
    escalationEmail: settings?.escalationEmail ?? null,
    webhookConfigured,
    supportedChannels: REPULL_SUPPORTED_CHANNELS.map((channel) => ({
      id: channel.id,
      label: channel.label,
    })),
  };
}

export async function getRepullSettings(
  agentId: string,
): Promise<
  { success: true; data: RepullSettings } | { success: false; error: string }
> {
  const resolved = await requireAgent(agentId);
  if ("error" in resolved) return { success: false, error: resolved.error };

  try {
    const data = await readSettings(agentId, resolved.agent.orgId);
    return { success: true, data };
  } catch (err) {
    logServerError("repull_settings_read_failed", {
      status: err instanceof RepullError ? err.status ?? 0 : 0,
    });
    return { success: false, error: mapRepullError(err) };
  }
}

/**
 * Starts the hosted Repull Connect flow. The returned URL is a full-page
 * redirect; Repull handles Airbnb OAuth and Booking.com's claim/Extranet
 * login, then sends the host back to our callback.
 */
export async function startRepullConnect(
  agentId: string,
  input: { scope?: RepullConnectScope; locale?: string } = {},
): Promise<{ success: true; data: { url: string } } | { success: false; error: string }> {
  const resolved = await requireAgent(agentId);
  if ("error" in resolved) return { success: false, error: resolved.error };
  const { agent } = resolved;

  const parsed = startConnectSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: "Invalid connection scope" };
  }

  const scope = parsed.data.scope;

  if (!OTA_MESSAGING_ENABLED[agent.plan as keyof typeof OTA_MESSAGING_ENABLED]) {
    return { success: false, error: "OTA messaging is not available on your plan" };
  }

  try {
    await ensureRepullWebhook();

    const state = randomBytes(24).toString("base64url");
    const session = await createRepullConnectSession({
      redirectUrl: `${getAppOrigin()}/api/repull/connect/callback`,
      state,
      allowedProviders: repullAllowedProvidersForScope(scope),
      accessType: "messaging",
      locale: parsed.data.locale,
    });

    await prisma.repullConnectSession.create({
      data: {
        orgId: agent.orgId,
        agentId,
        state,
        repullSessionId: session.sessionId,
        providerScope: scope,
        expiresAt: new Date(session.expiresAt),
      },
    });

    return { success: true, data: { url: session.url } };
  } catch (err) {
    logServerError("repull_connect_start_failed", {
      status: err instanceof RepullError ? err.status ?? 0 : 0,
    });
    return { success: false, error: mapRepullError(err) };
  }
}

export async function disconnectRepullAccount(
  agentId: string,
  accountId: string,
): Promise<{ success: true; data: RepullSettings } | { success: false; error: string }> {
  const resolved = await requireAgent(agentId);
  if ("error" in resolved) return { success: false, error: resolved.error };
  const { agent } = resolved;

  const account = await prisma.repullAccount.findFirst({
    where: { id: accountId, agentId, orgId: agent.orgId },
  });
  if (!account) return { success: false, error: "Account not found" };

  try {
    await disconnectRepullAccountApi(
      account.provider,
      account.externalAccountId,
    ).catch((err) => {
      // A stale account on Repull's side should not block local cleanup.
      logServerError("repull_disconnect_api_failed", {
        status: err instanceof RepullError ? err.status ?? 0 : 0,
      });
    });

    await prisma.repullAccount.delete({ where: { id: account.id } });

    const channel = repullChannelForProvider(account.provider);
    if (channel) {
      const remaining = await prisma.repullAccount.count({
        where: { agentId, orgId: agent.orgId, provider: account.provider },
      });
      if (remaining === 0) {
        await prisma.agentChannel.updateMany({
          where: { agentId, channel },
          data: { enabled: false },
        });
      }
    }

    revalidatePath(`/dashboard/agents/${agentId}`);
    revalidatePath(`/dashboard/agents/${agentId}/deploy/airbnb`);
    revalidatePath(`/dashboard/agents/${agentId}/deploy/booking-com`);

    const data = await readSettings(agentId, agent.orgId);
    return { success: true, data };
  } catch (err) {
    logServerError("repull_disconnect_failed", {
      status: err instanceof RepullError ? err.status ?? 0 : 0,
    });
    return { success: false, error: mapRepullError(err) };
  }
}

export async function updateRepullSettings(
  agentId: string,
  input: UpdateRepullSettingsInput,
): Promise<{ success: true; data: RepullSettings } | { success: false; error: string }> {
  const resolved = await requireAgent(agentId);
  if ("error" in resolved) return { success: false, error: resolved.error };
  const { agent } = resolved;

  const parsed = updateRepullSettingsSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Invalid settings",
    };
  }

  try {
    await prisma.repullAgentSettings.upsert({
      where: { agentId },
      create: {
        orgId: agent.orgId,
        agentId,
        autoReplyEnabled: parsed.data.autoReplyEnabled ?? true,
        escalationEmail: parsed.data.escalationEmail || null,
      },
      update: {
        ...(parsed.data.autoReplyEnabled !== undefined
          ? { autoReplyEnabled: parsed.data.autoReplyEnabled }
          : {}),
        ...(parsed.data.escalationEmail !== undefined
          ? { escalationEmail: parsed.data.escalationEmail || null }
          : {}),
      },
    });

    revalidatePath(`/dashboard/agents/${agentId}`);
    revalidatePath(`/dashboard/agents/${agentId}/deploy/airbnb`);
    revalidatePath(`/dashboard/agents/${agentId}/deploy/booking-com`);

    const data = await readSettings(agentId, agent.orgId);
    return { success: true, data };
  } catch (err) {
    logServerError("repull_settings_update_failed", {
      status: err instanceof RepullError ? err.status ?? 0 : 0,
    });
    return { success: false, error: "Could not save OTA settings" };
  }
}

/** Pulls fresh status/action metadata from Repull for the agent's accounts. */
export async function refreshRepullSettings(
  agentId: string,
): Promise<{ success: true; data: RepullSettings } | { success: false; error: string }> {
  const resolved = await requireAgent(agentId);
  if ("error" in resolved) return { success: false, error: resolved.error };
  const { agent } = resolved;

  try {
    await refreshRepullAgentAccounts(agentId, agent.orgId);
    const data = await readSettings(agentId, agent.orgId);
    return { success: true, data };
  } catch (err) {
    logServerError("repull_refresh_failed", {
      status: err instanceof RepullError ? err.status ?? 0 : 0,
    });
    return { success: false, error: mapRepullError(err) };
  }
}
