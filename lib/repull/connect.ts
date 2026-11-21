import type { RepullAccount } from "@prisma/client";

import { prisma } from "@/lib/db/prisma";
import { logServerWarning } from "@/lib/logger";

import {
  getRepullConnectionStatus,
  listRepullConnections,
  normalizeRepullProvider,
} from "./client";
import { repullAgentChannelForProvider } from "./channels";
import { RepullError } from "./errors";
import type { RepullConnectionAccount, RepullConnectionStatus } from "./types";
import type { RepullWebhookEvent } from "./types";
import { parseConnectSessionCompleted } from "./webhook-payload";

export type RepullAccountView = {
  id: string;
  provider: string;
  externalAccountId: string;
  connectionId: string | null;
  status: string;
  accessType: string | null;
  displayName: string | null;
  pictureUrl: string | null;
  hotelId: string | null;
  actionReason: string | null;
  actionMessage: string | null;
  fixUrl: string | null;
  connectedAt: string;
};

export function toRepullAccountView(account: RepullAccount): RepullAccountView {
  return {
    id: account.id,
    provider: account.provider,
    externalAccountId: account.externalAccountId,
    connectionId: account.connectionId,
    status: account.status,
    accessType: account.accessType,
    displayName: account.displayName,
    pictureUrl: account.pictureUrl,
    hotelId: account.hotelId,
    actionReason: account.actionReason,
    actionMessage: account.actionMessage,
    fixUrl: account.fixUrl,
    connectedAt: account.connectedAt.toISOString(),
  };
}

type AccountInput = {
  orgId: string;
  agentId: string;
  provider: string;
  externalAccountId: string;
  connectionId?: string | null;
  status?: string | null;
  accessType?: string | null;
  displayName?: string | null;
  pictureUrl?: string | null;
  hotelId?: string | null;
  actionReason?: string | null;
  actionMessage?: string | null;
  fixUrl?: string | null;
};

/**
 * Links one Repull account to an Anselio agent. Repull runs a single workspace
 * for Anselio, so an account can belong to exactly one agent; a second attempt
 * is rejected instead of silently stealing the routing.
 */
export async function reconcileRepullAccount(
  input: AccountInput,
): Promise<RepullAccount> {
  const provider = normalizeRepullProvider(input.provider);
  const externalAccountId = input.externalAccountId.trim();
  if (!externalAccountId) {
    throw new RepullError(
      "Repull did not return an external account id",
      422,
      "missing_external_account_id",
    );
  }

  const channel = repullAgentChannelForProvider(provider);
  if (!channel) {
    throw new RepullError(
      `Unsupported Repull provider: ${input.provider}`,
      422,
      "unsupported_provider",
    );
  }

  const existing = await prisma.repullAccount.findUnique({
    where: {
      provider_externalAccountId: { provider, externalAccountId },
    },
    select: { id: true, orgId: true, agentId: true },
  });

  if (existing && (existing.orgId !== input.orgId || existing.agentId !== input.agentId)) {
    throw new RepullError(
      "This Airbnb or Booking.com account is already connected to another agent.",
      409,
      "account_conflict",
    );
  }

  const data = {
    status: input.status ?? "active",
    accessType: input.accessType ?? null,
    displayName: input.displayName ?? null,
    pictureUrl: input.pictureUrl ?? null,
    hotelId: input.hotelId ?? null,
    actionReason: input.actionReason ?? null,
    actionMessage: input.actionMessage ?? null,
    fixUrl: input.fixUrl ?? null,
    connectionId: input.connectionId ?? null,
  };

  const account = await prisma.repullAccount.upsert({
    where: {
      provider_externalAccountId: { provider, externalAccountId },
    },
    create: {
      orgId: input.orgId,
      agentId: input.agentId,
      provider,
      externalAccountId,
      ...data,
    },
    update: data,
  });

  await prisma.agentChannel.upsert({
    where: { agentId_channel: { agentId: input.agentId, channel } },
    create: { agentId: input.agentId, channel, enabled: true },
    update: { enabled: true },
  });

  await prisma.repullAgentSettings.upsert({
    where: { agentId: input.agentId },
    create: { orgId: input.orgId, agentId: input.agentId },
    update: {},
  });

  return account;
}

function pickAccountFromStatus(
  status: RepullConnectionStatus,
  externalAccountId: string | null,
): RepullConnectionAccount | null {
  const accounts = status.accounts ?? [];
  if (externalAccountId) {
    const match = accounts.find(
      (account) => account.externalAccountId === externalAccountId,
    );
    if (match) return match;
  }

  const active = accounts.find((account) => account.connected !== false);
  return active ?? accounts[0] ?? null;
}

/**
 * Finalizes a hosted Connect session: reconciles the selected account and
 * marks the correlation row complete. Safe to call from both the redirect
 * callback and the `connect.session.completed` webhook.
 */
export async function completeRepullConnectSession(input: {
  state: string;
  provider?: string | null;
  externalAccountId?: string | null;
  connectionId?: string | null;
}): Promise<{ agentId: string; account: RepullAccount } | null> {
  const session = await prisma.repullConnectSession.findUnique({
    where: { state: input.state },
  });
  if (!session) return null;

  let provider = input.provider ?? null;
  let externalAccountId = input.externalAccountId ?? null;
  let connectionId = input.connectionId ?? null;
  let status: RepullConnectionStatus | null = null;

  if (provider) {
    try {
      status = await getRepullConnectionStatus(provider);
    } catch (err) {
      logServerWarning("repull_connect_status_fetch_failed", {
        provider,
        status: err instanceof RepullError ? err.status ?? 0 : 0,
      });
    }
  }

  if (status) {
    const picked = pickAccountFromStatus(status, externalAccountId);
    provider = provider ?? status.provider;
    externalAccountId =
      externalAccountId ?? picked?.externalAccountId ?? status.externalAccountId ?? null;
    connectionId =
      connectionId ?? picked?.connectionId ?? status.connectionId ?? status.id ?? null;
  }

  if (!provider || !externalAccountId) {
    throw new RepullError(
      "Repull did not identify the connected account",
      422,
      "missing_connected_account",
    );
  }

  const picked = status ? pickAccountFromStatus(status, externalAccountId) : null;

  const account = await reconcileRepullAccount({
    orgId: session.orgId,
    agentId: session.agentId,
    provider,
    externalAccountId,
    connectionId,
    status: picked?.status ?? status?.status ?? "active",
    accessType: picked?.accessType ?? status?.accessType ?? null,
    displayName: picked?.name ?? status?.host?.name ?? null,
    pictureUrl: picked?.pictureUrl ?? status?.host?.pictureUrl ?? null,
    actionReason: picked?.action?.reason ?? status?.action?.reason ?? null,
    actionMessage: picked?.action?.message ?? status?.action?.message ?? null,
    fixUrl: picked?.fixUrl ?? status?.fixUrl ?? null,
  });

  await prisma.repullConnectSession.update({
    where: { id: session.id },
    data: {
      status: "completed",
      provider: normalizeRepullProvider(provider),
      externalAccountId,
      connectionId,
      completedAt: new Date(),
    },
  });

  return { agentId: session.agentId, account };
}

export async function handleRepullConnectCompletedEvent(
  event: RepullWebhookEvent,
): Promise<void> {
  const data = parseConnectSessionCompleted(event);
  if (!data?.state) {
    logServerWarning("repull_connect_event_without_state", { eventId: event.eventId });
    return;
  }

  await completeRepullConnectSession({
    state: data.state,
    provider: data.provider,
    externalAccountId: data.externalAccountId,
    connectionId: data.connectionId !== null ? String(data.connectionId) : null,
  });
}

export async function handleRepullAccountDisconnectedEvent(
  event: RepullWebhookEvent,
): Promise<void> {
  const provider = typeof event.data.provider === "string" ? event.data.provider : null;
  const externalAccountId =
    typeof event.data.accountId === "string" ? event.data.accountId : null;
  const connectionId =
    typeof event.data.connectionId === "string" ? event.data.connectionId : null;

  if (!provider) return;
  const normalized = normalizeRepullProvider(provider);

  const account = externalAccountId
    ? await prisma.repullAccount.findUnique({
        where: {
          provider_externalAccountId: {
            provider: normalized,
            externalAccountId,
          },
        },
      })
    : connectionId
      ? await prisma.repullAccount.findFirst({ where: { connectionId } })
      : null;

  if (!account) {
    logServerWarning("repull_account_disconnected_unknown", {
      provider: normalized,
      hasAccountId: Boolean(externalAccountId),
    });
    return;
  }

  await prisma.repullAccount.update({
    where: { id: account.id },
    data: {
      status: "disconnected",
      actionReason: "disconnected",
      actionMessage: "Repull lost access to this account. Reconnect to resume replies.",
    },
  });
}

export async function markRepullConnectSessionAbandoned(
  event: RepullWebhookEvent,
): Promise<void> {
  const state = typeof event.data.state === "string" ? event.data.state : null;
  if (!state) return;

  const repullStatus =
    typeof event.data.status === "string" ? event.data.status : null;
  const awaitingMapping = repullStatus === "awaiting_room_mapping";
  const provider =
    typeof event.data.provider === "string"
      ? normalizeRepullProvider(event.data.provider)
      : null;
  const externalAccountId =
    typeof event.data.externalAccountId === "string"
      ? event.data.externalAccountId
      : null;
  const fixUrl = typeof event.data.fixUrl === "string" ? event.data.fixUrl : null;
  const nextStep =
    typeof event.data.nextStep === "string" ? event.data.nextStep : null;

  await prisma.repullConnectSession.updateMany({
    where: { state, status: "pending" },
    data: {
      status: awaitingMapping ? "needs_mapping" : "cancelled",
      ...(provider ? { provider } : {}),
      ...(externalAccountId ? { externalAccountId } : {}),
    },
  });

  // Booking.com Extranet connections can be authorized before their rooms are
  // mapped. Surface the durable resume link on the account so the dashboard can
  // tell the host exactly what is left to do.
  if (awaitingMapping && provider && externalAccountId) {
    const account = await prisma.repullAccount.findUnique({
      where: {
        provider_externalAccountId: { provider, externalAccountId },
      },
      select: { id: true },
    });
    if (account) {
      await prisma.repullAccount.update({
        where: { id: account.id },
        data: {
          status: "needs_permissions",
          actionReason: "awaiting_room_mapping",
          actionMessage:
            nextStep ?? "Finish mapping your Booking.com rooms to resume replies.",
          fixUrl,
        },
      });
    }
  }
}

/**
 * Refreshes stored status/action metadata for an agent's accounts from the
 * Repull workspace. Used by the "Check status" action in the dashboard.
 */
export async function refreshRepullAgentAccounts(
  agentId: string,
  orgId: string,
): Promise<number> {
  const accounts = await prisma.repullAccount.findMany({
    where: { agentId, orgId },
    select: { id: true, provider: true, externalAccountId: true },
  });
  if (accounts.length === 0) return 0;

  const connections = await listRepullConnections();
  let updated = 0;

  for (const account of accounts) {
    const connection = connections.find(
      (candidate) =>
        normalizeRepullProvider(candidate.provider) === account.provider,
    );
    if (!connection) continue;

    const entry = pickAccountFromStatus(connection, account.externalAccountId);

    await prisma.repullAccount.update({
      where: { id: account.id },
      data: {
        status: entry?.status ?? connection.status ?? "active",
        accessType: entry?.accessType ?? connection.accessType ?? null,
        actionReason: entry?.action?.reason ?? connection.action?.reason ?? null,
        actionMessage: entry?.action?.message ?? connection.action?.message ?? null,
        fixUrl: entry?.fixUrl ?? connection.fixUrl ?? null,
        lastError: null,
        lastErrorAt: null,
      },
    });
    updated += 1;
  }

  return updated;
}
