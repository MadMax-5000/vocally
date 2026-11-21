import { beforeEach, describe, expect, it, vi } from "vitest";

const { prismaMock } = vi.hoisted(() => ({
  prismaMock: {
    repullAccount: { findUnique: vi.fn() },
    agent: { findFirst: vi.fn() },
    repullMessageDedupe: { create: vi.fn(), deleteMany: vi.fn() },
    repullConversation: { findUnique: vi.fn(), create: vi.fn(), update: vi.fn() },
    session: { create: vi.fn() },
    message: { create: vi.fn() },
    repullAgentSettings: { findUnique: vi.fn() },
  },
}));

vi.mock("@/lib/db/prisma", () => ({ prisma: prismaMock }));
vi.mock("@/lib/ai/process-message", () => ({ processMessage: vi.fn() }));
vi.mock("@/lib/email/send", () => ({ sendEmail: vi.fn() }));
vi.mock("@/lib/repull/client", () => ({
  getRepullConversation: vi.fn(),
  getRepullProperty: vi.fn(),
  getRepullReservation: vi.fn(),
  listRepullConversationMessages: vi.fn(),
  normalizeRepullProvider: (provider: string) =>
    provider === "booking-extranet-login" || provider === "booking_extranet"
      ? "booking_extranet"
      : provider,
  sendRepullConversationMessage: vi.fn(),
}));

import { Prisma } from "@prisma/client";

import { processMessage } from "@/lib/ai/process-message";
import { prisma } from "@/lib/db/prisma";
import { sendEmail } from "@/lib/email/send";
import {
  getRepullConversation,
  getRepullProperty,
  getRepullReservation,
  listRepullConversationMessages,
  sendRepullConversationMessage,
} from "@/lib/repull/client";
import { handleRepullInbound } from "@/lib/repull/inbound";
import { resetRepullSendRateLimitForTests } from "@/lib/repull/rate-limit";
import type { RepullWebhookEvent } from "@/lib/repull/types";

const AIRBNB_ACCOUNT = {
  id: "acct-1",
  orgId: "org-1",
  agentId: "agent-1",
  provider: "airbnb",
  externalAccountId: "host-123",
  connectionId: "conn-1",
  status: "active",
  accessType: "messaging",
  displayName: "Casa Atlas",
  pictureUrl: null,
  hotelId: null,
  actionReason: null,
  actionMessage: null,
  fixUrl: null,
  connectedAt: new Date(),
  lastError: null,
  lastErrorAt: null,
  createdAt: new Date(),
  updatedAt: new Date(),
};

const CONVERSATION = {
  id: "thr-1",
  platform: "airbnb",
  externalThreadId: "athread-1",
  guestId: "guest-1",
  listingId: "555",
  reservationId: "987",
  lastMessageAt: "2026-11-21T10:00:00Z",
  account: {
    provider: "airbnb",
    externalAccountId: "host-123",
    connectionId: "conn-1",
  },
  guest: { id: "guest-1", displayName: "Sarah" },
};

const INBOUND_MESSAGE = {
  id: "msg-1",
  externalMessageId: "amsg-1",
  direction: "inbound" as const,
  body: "Can we check in early?",
  sentAt: "2026-11-21T09:59:00Z",
};

function event(overrides: Record<string, unknown> = {}): RepullWebhookEvent {
  return {
    event: "reservation.message.received",
    eventId: "evt-1",
    timestamp: "2026-11-21T10:00:00Z",
    account: {
      id: 42,
      provider: "airbnb",
      externalAccountId: "host-123",
    },
    data: {
      threadId: "thr-1",
      externalThreadId: "athread-1",
      messageId: "msg-1",
      externalMessageId: "amsg-1",
      channel: "airbnb",
      body: "Can we check in early?",
      sentAt: "2026-11-21T09:59:00Z",
      direction: "inbound",
      from: { type: "guest", name: "Sarah" },
    },
    ...overrides,
  } as RepullWebhookEvent;
}

describe("handleRepullInbound", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    resetRepullSendRateLimitForTests();

    vi.mocked(getRepullConversation).mockResolvedValue(CONVERSATION as never);
    vi.mocked(getRepullProperty).mockResolvedValue(null as never);
    vi.mocked(getRepullReservation).mockResolvedValue(null as never);
    vi.mocked(prisma.repullAccount.findUnique).mockResolvedValue(
      AIRBNB_ACCOUNT as never,
    );
    vi.mocked(prisma.agent.findFirst).mockResolvedValue({
      id: "agent-1",
      orgId: "org-1",
      status: "ACTIVE",
      channels: [{ enabled: true }],
    } as never);
    vi.mocked(listRepullConversationMessages).mockResolvedValue({
      data: [INBOUND_MESSAGE],
      pagination: { nextCursor: null, hasMore: false },
    } as never);
    vi.mocked(prisma.repullMessageDedupe.create).mockResolvedValue({} as never);
    vi.mocked(prisma.repullMessageDedupe.deleteMany).mockResolvedValue({
      count: 0,
    } as never);
    vi.mocked(prisma.repullConversation.findUnique).mockResolvedValue(null);
    vi.mocked(prisma.repullConversation.create).mockResolvedValue({} as never);
    vi.mocked(prisma.repullConversation.update).mockResolvedValue({} as never);
    vi.mocked(prisma.session.create).mockResolvedValue({
      id: "session-1",
    } as never);
    vi.mocked(prisma.message.create).mockResolvedValue({} as never);
    vi.mocked(prisma.repullAgentSettings.findUnique).mockResolvedValue({
      autoReplyEnabled: true,
      escalationEmail: null,
    } as never);
    vi.mocked(processMessage).mockResolvedValue({
      botContent: "Early check-in is subject to availability.",
      sessionId: "session-1",
    } as never);
    vi.mocked(sendRepullConversationMessage).mockResolvedValue({
      id: "out-1",
      conversationId: 1,
      externalMessageId: "amsg-2",
      channel: "airbnb",
      status: "sent",
      direction: "outbound",
    } as never);
    vi.mocked(sendEmail).mockResolvedValue({ messageId: "email-1" } as never);
  });

  it("replies inside the native Airbnb thread with the account selector", async () => {
    const result = await handleRepullInbound(event());

    expect(result).toEqual({ status: "replied", reason: "replied" });
    expect(processMessage).toHaveBeenCalledWith(
      expect.objectContaining({
        orgId: "org-1",
        agentId: "agent-1",
        sessionId: "session-1",
        channel: "AIRBNB",
        message: "Can we check in early?",
      }),
    );
    expect(sendRepullConversationMessage).toHaveBeenCalledWith("thr-1", {
      message: "Early check-in is subject to availability.",
      account: "airbnb:host-123",
      idempotencyKey: "anselio-repull:amsg-1",
    });
    expect(prisma.session.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ channel: "AIRBNB" }),
      }),
    );
    expect(prisma.message.create).toHaveBeenCalledTimes(2);
  });

  it("omits the Airbnb account selector for Booking.com replies", async () => {
    const bookingAccount = {
      ...AIRBNB_ACCOUNT,
      id: "acct-2",
      provider: "booking_extranet",
      externalAccountId: "hotel-99",
    };
    vi.mocked(prisma.repullAccount.findUnique).mockResolvedValue(
      bookingAccount as never,
    );
    vi.mocked(getRepullConversation).mockResolvedValue({
      ...CONVERSATION,
      platform: "booking",
      account: {
        provider: "booking_extranet",
        externalAccountId: "hotel-99",
        connectionId: "conn-2",
      },
    } as never);
    const bookingEvent = event({
      account: {
        id: 43,
        provider: "booking_extranet",
        externalAccountId: "hotel-99",
      },
      data: {
        ...(event().data as Record<string, unknown>),
        channel: "booking",
      },
    });

    const result = await handleRepullInbound(bookingEvent);

    expect(result.status).toBe("replied");
    expect(sendRepullConversationMessage).toHaveBeenCalledWith("thr-1", {
      message: "Early check-in is subject to availability.",
      idempotencyKey: "anselio-repull:amsg-1",
    });
    expect(prisma.session.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ channel: "BOOKING_COM" }),
      }),
    );
  });

  it("ignores messages for a disabled channel", async () => {
    vi.mocked(prisma.agent.findFirst).mockResolvedValue({
      id: "agent-1",
      orgId: "org-1",
      status: "ACTIVE",
      channels: [{ enabled: false }],
    } as never);

    expect(await handleRepullInbound(event())).toEqual({
      status: "ignored",
      reason: "channel_disabled",
    });
    expect(processMessage).not.toHaveBeenCalled();
    expect(sendRepullConversationMessage).not.toHaveBeenCalled();
  });

  it("ignores duplicate deliveries", async () => {
    vi.mocked(prisma.repullMessageDedupe.create).mockRejectedValue(
      new Prisma.PrismaClientKnownRequestError("Unique constraint failed", {
        code: "P2002",
        clientVersion: "test",
      }),
    );

    expect(await handleRepullInbound(event())).toEqual({
      status: "ignored",
      reason: "duplicate_message",
    });
    expect(processMessage).not.toHaveBeenCalled();
  });

  it("ignores messages when auto replies are off", async () => {
    vi.mocked(prisma.repullAgentSettings.findUnique).mockResolvedValue({
      autoReplyEnabled: false,
      escalationEmail: null,
    } as never);

    expect(await handleRepullInbound(event())).toEqual({
      status: "ignored",
      reason: "auto_reply_disabled",
    });
    expect(sendRepullConversationMessage).not.toHaveBeenCalled();
  });

  it("leaves human-takeover threads to the agent", async () => {
    vi.mocked(prisma.repullConversation.findUnique).mockResolvedValue({
      id: "mapping-1",
      propertyContext: null,
      sessionId: "session-1",
      session: { id: "session-1", status: "HUMAN" },
    } as never);

    expect(await handleRepullInbound(event())).toEqual({
      status: "ignored",
      reason: "human_takeover",
    });
    expect(prisma.session.create).not.toHaveBeenCalled();
    expect(sendRepullConversationMessage).not.toHaveBeenCalled();
  });

  it("sends the escalation message and notifies the property team", async () => {
    vi.mocked(prisma.repullAgentSettings.findUnique).mockResolvedValue({
      autoReplyEnabled: true,
      escalationEmail: "team@casa.com",
    } as never);
    vi.mocked(processMessage).mockResolvedValue({
      botContent: "Let me check that.",
      customerFacingMessage: "I'll connect you with our team.",
      escalation: { shouldEscalate: true, reason: "sensitive_request" },
      sessionId: "session-1",
    } as never);

    const result = await handleRepullInbound(event());

    expect(result).toEqual({ status: "escalated", reason: "escalated" });
    expect(sendRepullConversationMessage).toHaveBeenCalledWith(
      "thr-1",
      expect.objectContaining({
        message: "I'll connect you with our team.",
        account: "airbnb:host-123",
      }),
    );
    expect(sendEmail).toHaveBeenCalledWith(
      expect.objectContaining({
        to: "team@casa.com",
        subject: expect.stringContaining("Airbnb escalation"),
      }),
    );
  });

  it("suppresses a reply that was already sent seconds ago", async () => {
    vi.mocked(listRepullConversationMessages).mockResolvedValue({
      data: [
        INBOUND_MESSAGE,
        {
          id: "out-1",
          externalMessageId: "amsg-2",
          direction: "outbound",
          body: "Early check-in is subject to availability.",
          sentAt: new Date().toISOString(),
        },
      ],
      pagination: { nextCursor: null, hasMore: false },
    } as never);

    expect(await handleRepullInbound(event())).toEqual({
      status: "ignored",
      reason: "duplicate_outbound",
    });
    expect(sendRepullConversationMessage).not.toHaveBeenCalled();
  });

  it("ignores malformed events and unknown accounts", async () => {
    expect(await handleRepullInbound(event({ data: { body: "hello" } }))).toEqual({
      status: "ignored",
      reason: "invalid_payload",
    });

    vi.mocked(prisma.repullAccount.findUnique).mockResolvedValue(null);
    expect(await handleRepullInbound(event())).toEqual({
      status: "ignored",
      reason: "account_not_found",
    });
  });
});
