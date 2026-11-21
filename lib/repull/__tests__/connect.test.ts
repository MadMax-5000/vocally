import { beforeEach, describe, expect, it, vi } from "vitest";

const { prismaMock } = vi.hoisted(() => ({
  prismaMock: {
    repullConnectSession: {
      findUnique: vi.fn(),
      update: vi.fn(),
      updateMany: vi.fn(),
    },
    repullAccount: {
      findUnique: vi.fn(),
      findFirst: vi.fn(),
      upsert: vi.fn(),
      update: vi.fn(),
    },
    repullAgentSettings: { upsert: vi.fn() },
    agentChannel: { upsert: vi.fn() },
  },
}));

vi.mock("@/lib/db/prisma", () => ({ prisma: prismaMock }));
vi.mock("@/lib/repull/client", () => ({
  getRepullConnectionStatus: vi.fn(),
  listRepullConnections: vi.fn(),
  normalizeRepullProvider: (provider: string) =>
    provider === "booking-extranet-login" || provider === "booking_extranet"
      ? "booking_extranet"
      : provider,
}));

import { getRepullConnectionStatus } from "@/lib/repull/client";
import {
  completeRepullConnectSession,
  handleRepullAccountDisconnectedEvent,
  markRepullConnectSessionAbandoned,
} from "@/lib/repull/connect";
import type { RepullWebhookEvent } from "@/lib/repull/types";

const CONNECT_SESSION = {
  id: "row-1",
  orgId: "org-1",
  agentId: "agent-1",
  state: "state-1",
  repullSessionId: "cs_1",
  providerScope: "airbnb",
  status: "pending",
  completedAt: null,
};

function event(
  name: string,
  data: Record<string, unknown>,
): RepullWebhookEvent {
  return {
    event: name,
    eventId: "evt-1",
    timestamp: "2026-11-21T10:00:00Z",
    data,
  } as RepullWebhookEvent;
}

describe("Repull connect reconciliation", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(prismaMock.repullConnectSession.findUnique).mockResolvedValue(
      CONNECT_SESSION as never,
    );
    vi.mocked(prismaMock.repullConnectSession.update).mockResolvedValue(
      CONNECT_SESSION as never,
    );
    vi.mocked(prismaMock.repullConnectSession.updateMany).mockResolvedValue({
      count: 1,
    } as never);
    vi.mocked(prismaMock.repullAccount.findUnique).mockResolvedValue(null);
    vi.mocked(prismaMock.repullAccount.findFirst).mockResolvedValue(null);
    vi.mocked(prismaMock.repullAccount.upsert).mockResolvedValue({
      id: "acct-1",
    } as never);
    vi.mocked(prismaMock.repullAccount.update).mockResolvedValue({} as never);
    vi.mocked(prismaMock.repullAgentSettings.upsert).mockResolvedValue(
      {} as never,
    );
    vi.mocked(prismaMock.agentChannel.upsert).mockResolvedValue({} as never);
    vi.mocked(getRepullConnectionStatus).mockResolvedValue({
      connected: true,
      provider: "airbnb",
      accounts: [
        {
          externalAccountId: "host-123",
          connectionId: "conn-1",
          name: "Casa Atlas",
          accessType: "messaging",
        },
      ],
    } as never);
  });

  it("links a completed session to the org and enables the channel", async () => {
    const result = await completeRepullConnectSession({
      state: "state-1",
      provider: "airbnb",
      externalAccountId: "host-123",
      connectionId: "conn-1",
    });

    expect(result?.agentId).toBe("agent-1");
    expect(prismaMock.repullAccount.upsert).toHaveBeenCalledWith(
      expect.objectContaining({
        create: expect.objectContaining({
          orgId: "org-1",
          agentId: "agent-1",
          provider: "airbnb",
          externalAccountId: "host-123",
          accessType: "messaging",
        }),
      }),
    );
    expect(prismaMock.agentChannel.upsert).toHaveBeenCalledWith(
      expect.objectContaining({
        create: { agentId: "agent-1", channel: "AIRBNB", enabled: true },
      }),
    );
    expect(prismaMock.repullConnectSession.update).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ status: "completed" }),
      }),
    );
  });

  it("records a Booking.com room-mapping fix link when a session is abandoned", async () => {
    vi.mocked(prismaMock.repullAccount.findUnique).mockResolvedValue({
      id: "acct-2",
    } as never);

    await markRepullConnectSessionAbandoned(
      event("connect.session.abandoned", {
        state: "state-1",
        status: "awaiting_room_mapping",
        reason: "mapping_not_finished",
        provider: "booking_extranet",
        externalAccountId: "hotel-99",
        fixUrl: "https://connect.repull.dev/resume/1701",
        nextStep: "Match your rooms to finish connecting Booking.com.",
      }),
    );

    expect(prismaMock.repullConnectSession.updateMany).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ status: "needs_mapping" }),
      }),
    );
    expect(prismaMock.repullAccount.update).toHaveBeenCalledWith({
      where: { id: "acct-2" },
      data: expect.objectContaining({
        actionReason: "awaiting_room_mapping",
        actionMessage: "Match your rooms to finish connecting Booking.com.",
        fixUrl: "https://connect.repull.dev/resume/1701",
      }),
    });
  });

  it("marks fully abandoned sessions as cancelled", async () => {
    await markRepullConnectSessionAbandoned(
      event("connect.session.abandoned", {
        state: "state-1",
        status: "expired",
        reason: "not_finished",
      }),
    );

    expect(prismaMock.repullConnectSession.updateMany).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ status: "cancelled" }),
      }),
    );
    expect(prismaMock.repullAccount.update).not.toHaveBeenCalled();
  });

  it("marks an account disconnected when Repull loses access", async () => {
    vi.mocked(prismaMock.repullAccount.findUnique).mockResolvedValue({
      id: "acct-1",
    } as never);

    await handleRepullAccountDisconnectedEvent(
      event("account.disconnected", {
        provider: "airbnb",
        accountId: "host-123",
        connectionId: "conn-1",
        reason: "refresh_token_rejected",
      }),
    );

    expect(prismaMock.repullAccount.update).toHaveBeenCalledWith({
      where: { id: "acct-1" },
      data: expect.objectContaining({ status: "disconnected" }),
    });
  });
});
