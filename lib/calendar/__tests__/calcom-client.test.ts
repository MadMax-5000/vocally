import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";

import { encryptToken } from "@/lib/crypto/token-encryption";
import type { ResolvedBookAppointmentAction } from "@/lib/deploy/book-appointment-action";

import {
  createCalcomClient,
  listCalcomEventTypes,
} from "@/lib/calendar/calcom/client";
import { CalendarSlotTakenError, type CalendarConnectionRecord } from "@/lib/calendar/types";

const action: ResolvedBookAppointmentAction = {
  enabled: true,
  whenToOffer: "intent_only",
  notifyEmail: null,
  calendarProvider: "calcom",
  timezone: "Africa/Casablanca",
  durationMinutes: 30,
  slotIntervalMinutes: 30,
  workingHours: { days: [1, 2, 3, 4, 5], start: "09:00", end: "18:00" },
  maxDaysAhead: 14,
  eventTypeUri: "123",
};

let connection: CalendarConnectionRecord;

beforeAll(() => {
  process.env.TOKEN_ENCRYPTION_KEY = "test-key-for-calcom-client-tests";
  connection = {
    id: "cal_1",
    orgId: "org_1",
    agentId: "agent_1",
    provider: "CALCOM",
    refreshTokenEnc: encryptToken("cal_live_test_key"),
    accessTokenEnc: null,
    tokenExpiresAt: null,
    accountEmail: "clinic@example.com",
    calendarId: null,
    externalUserUri: "clinic",
    externalOrgUri: null,
  };
});

afterEach(() => {
  vi.unstubAllGlobals();
});

function stubFetch(status: number, body: unknown) {
  const mock = vi.fn(async () => new Response(JSON.stringify(body), { status }));
  vi.stubGlobal("fetch", mock);
  return mock;
}

describe("cal.com client", () => {
  it("lists range slots, drops past ones, and asks for the selected event type", async () => {
    const mock = stubFetch(200, {
      status: "success",
      data: {
        "2026-12-15": [
          { start: "2026-12-15T09:00:00.000+01:00", end: "2026-12-15T09:30:00.000+01:00" },
          { start: "2026-12-15T07:00:00.000+01:00", end: "2026-12-15T07:30:00.000+01:00" },
        ],
      },
    });

    const slots = await createCalcomClient(connection, action).listSlots({
      from: new Date("2026-12-15T00:00:00.000Z"),
      to: new Date("2026-12-16T00:00:00.000Z"),
      now: new Date("2026-12-15T08:00:00.000Z"),
    });

    expect(slots).toHaveLength(1);
    expect(slots[0].start.toISOString()).toBe("2026-12-15T08:00:00.000Z");
    expect(slots[0].end.toISOString()).toBe("2026-12-15T08:30:00.000Z");

    const [url, init] = mock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toContain("/v2/slots");
    expect(url).toContain("eventTypeId=123");
    expect(url).toContain("format=range");
    expect((init.headers as Record<string, string>)["cal-api-version"]).toBe("2024-09-04");
    expect((init.headers as Record<string, string>).Authorization).toBe("Bearer cal_live_test_key");
  });

  it("books a slot with the attendee email and returns the booking uid", async () => {
    const mock = stubFetch(201, { status: "success", data: { uid: "booking_uid_1" } });

    const result = await createCalcomClient(connection, action).bookSlot({
      start: new Date("2026-12-15T08:00:00.000Z"),
      customerName: "Salma",
      customerEmail: "salma@example.com",
    });

    expect(result.eventId).toBe("booking_uid_1");
    const [url, init] = mock.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toContain("/v2/bookings");
    expect(JSON.parse(String(init.body))).toMatchObject({
      start: "2026-12-15T08:00:00.000Z",
      eventTypeId: 123,
      attendee: { name: "Salma", email: "salma@example.com", timeZone: "Africa/Casablanca" },
    });
  });

  it("maps an availability conflict to a retryable slot-taken error", async () => {
    stubFetch(409, { status: "error", error: { message: "no_available_users_found_error" } });

    await expect(
      createCalcomClient(connection, action).bookSlot({
        start: new Date("2026-12-15T08:00:00.000Z"),
        customerName: "Salma",
        customerEmail: "salma@example.com",
      }),
    ).rejects.toBeInstanceOf(CalendarSlotTakenError);
  });
});

describe("cal.com event types", () => {
  it("reads the flat v2 list and the older grouped shape", async () => {
    stubFetch(200, {
      status: "success",
      data: [{ id: 7, title: "Demo", lengthInMinutes: 30 }],
    });
    expect(await listCalcomEventTypes(connection)).toEqual([
      { uri: "7", name: "Demo", duration: 30 },
    ]);

    stubFetch(200, {
      status: "success",
      data: { eventTypeGroups: [{ eventTypes: [{ id: 9, title: "Consult", lengthInMinutes: 45 }] }] },
    });
    expect(await listCalcomEventTypes(connection)).toEqual([
      { uri: "9", name: "Consult", duration: 45 },
    ]);
  });
});
