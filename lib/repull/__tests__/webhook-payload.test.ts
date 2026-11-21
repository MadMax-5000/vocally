import { describe, expect, it } from "vitest";

import {
  parseConnectSessionCompleted,
  parseRepullWebhookEvent,
  parseReservationMessageReceived,
  repullMessageKey,
} from "../webhook-payload";

const MESSAGE_EVENT = {
  event: "reservation.message.received",
  eventId: "e8b6f9a0-0000-4000-8000-000000000001",
  apiVersion: "2026-04",
  timestamp: "2026-11-21T10:00:00.000Z",
  account: { id: 42, provider: "airbnb", externalAccountId: "123456" },
  data: {
    hotelId: "hotel-1",
    reservationId: 987,
    threadId: "thr-1",
    externalThreadId: "athread-1",
    listingId: 555,
    channel: "airbnb",
    messageId: "msg-1",
    externalMessageId: "amsg-1",
    confirmationCode: "CONF1",
    from: { type: "guest", name: "Sarah" },
    body: "Can we check in early?",
    sentAt: "2026-11-21T09:59:00.000Z",
    direction: "inbound",
    translatedBody: "Can we check in early?",
    attachments: [],
  },
};

describe("parseRepullWebhookEvent", () => {
  it("parses a reservation message envelope", () => {
    const event = parseRepullWebhookEvent(MESSAGE_EVENT);
    expect(event).not.toBeNull();
    expect(event?.event).toBe("reservation.message.received");
    expect(event?.eventId).toBe(MESSAGE_EVENT.eventId);
    expect(event?.account).toEqual({
      id: 42,
      provider: "airbnb",
      externalAccountId: "123456",
    });
    expect(event?.data.threadId).toBe("thr-1");
  });

  it("coerces numeric ids and defaults missing optional fields", () => {
    const event = parseRepullWebhookEvent({
      event: "connect.session.completed",
      eventId: "evt-2",
      data: { sessionId: "cs_1", connectionId: "77" },
    });

    expect(event).toMatchObject({
      event: "connect.session.completed",
      data: { sessionId: "cs_1", connectionId: "77" },
      account: null,
    });
    expect(event?.timestamp).toEqual(expect.any(String));
    if (!event) throw new Error("expected parsed event");
    expect(parseConnectSessionCompleted(event)?.connectionId).toBe(77);
  });

  it("rejects malformed envelopes", () => {
    expect(parseRepullWebhookEvent(null)).toBeNull();
    expect(parseRepullWebhookEvent("payload")).toBeNull();
    expect(parseRepullWebhookEvent({ event: "x", data: {} })).toBeNull();
    expect(parseRepullWebhookEvent({ eventId: "evt-1", data: {} })).toBeNull();
  });

  it("normalizes reservation message data for the AI pipeline", () => {
    const event = parseRepullWebhookEvent(MESSAGE_EVENT);
    if (!event) throw new Error("expected parsed event");

    const data = parseReservationMessageReceived(event);
    expect(data).toMatchObject({
      threadId: "thr-1",
      reservationId: 987,
      listingId: 555,
      channel: "airbnb",
      externalMessageId: "amsg-1",
      direction: "inbound",
      body: "Can we check in early?",
    });
    expect(repullMessageKey(event, data!)).toBe("amsg-1");
  });

  it("rejects reservation messages without a thread or message id", () => {
    const event = parseRepullWebhookEvent({
      event: "reservation.message.received",
      eventId: "evt-3",
      data: { body: "hello" },
    });
    if (!event) throw new Error("expected parsed event");
    expect(parseReservationMessageReceived(event)).toBeNull();
  });

  it("parses connect completion data", () => {
    const event = parseRepullWebhookEvent({
      event: "connect.session.completed",
      eventId: "evt-4",
      data: {
        sessionId: "cs_1",
        state: "state-1",
        provider: "booking_extranet",
        externalAccountId: "hotel-1",
        connectionId: 12,
        completedAt: "2026-11-21T10:00:00.000Z",
      },
    });
    if (!event) throw new Error("expected parsed event");

    expect(parseConnectSessionCompleted(event)).toEqual({
      sessionId: "cs_1",
      state: "state-1",
      provider: "booking_extranet",
      externalAccountId: "hotel-1",
      connectionId: 12,
      purpose: "connect",
      completedAt: "2026-11-21T10:00:00.000Z",
    });
  });

  it("falls back to Repull's message id when the platform id is missing", () => {
    const payloadData: Record<string, unknown> = { ...MESSAGE_EVENT.data };
    delete payloadData.externalMessageId;
    const event = parseRepullWebhookEvent({ ...MESSAGE_EVENT, data: payloadData });
    if (!event) throw new Error("expected parsed event");
    const data = parseReservationMessageReceived(event);
    if (!data) throw new Error("expected parsed data");
    expect(repullMessageKey(event, data)).toBe("msg-1");
  });
});
