import { describe, expect, it } from "vitest";

import {
  buildWorkingHourDays,
  isSlotWithinWindow,
  MAX_PICKER_DAYS,
  MAX_PICKER_SLOTS_PER_DAY,
} from "@/lib/chat/booking-block";
import type { ResolvedBookAppointmentAction } from "@/lib/deploy/book-appointment-action";

const action: ResolvedBookAppointmentAction = {
  enabled: true,
  whenToOffer: "intent_only",
  notifyEmail: null,
  calendarProvider: "none",
  timezone: "Africa/Casablanca",
  durationMinutes: 30,
  slotIntervalMinutes: 30,
  workingHours: { days: [1, 2, 3, 4, 5], start: "09:00", end: "18:00" },
  maxDaysAhead: 14,
  eventTypeUri: null,
};

/** Monday 16 November 2026, 08:00 in Casablanca (UTC+1). */
const mondayMorning = new Date("2026-11-16T07:00:00.000Z");

describe("buildWorkingHourDays", () => {
  it("starts at the first working slot and caps the grid per day", () => {
    const days = buildWorkingHourDays(action, [], mondayMorning);

    expect(days[0]?.date).toBe("2026-11-16");
    expect(days[0]?.slots[0]).toBe("09:00");
    expect(days[0]?.slots.length).toBe(MAX_PICKER_SLOTS_PER_DAY);
  });

  it("predicts the same slots as the mock in the reference design", () => {
    // 15:30 is the third slot of an afternoon start, so verify a mid-day window.
    const afternoon: ResolvedBookAppointmentAction = {
      ...action,
      workingHours: { days: [0, 1, 2, 3, 4, 5, 6], start: "15:00", end: "19:00" },
    };
    const days = buildWorkingHourDays(
      afternoon,
      [],
      new Date("2026-11-16T14:00:00.000Z"),
    );
    expect(days[0]?.slots).toEqual([
      "15:00",
      "15:30",
      "16:00",
      "16:30",
      "17:00",
      "17:30",
      "18:00",
      "18:30",
    ]);
  });

  it("skips weekends, past times, and busy intervals", () => {
    const days = buildWorkingHourDays(
      action,
      [
        {
          start: new Date("2026-11-16T08:00:00.000Z"), // 09:00 local
          end: new Date("2026-11-16T08:30:00.000Z"),
        },
      ],
      mondayMorning,
    );

    expect(days[0]?.slots).not.toContain("09:00");
    expect(days[0]?.slots[0]).toBe("09:30");
    expect(days.length).toBeLessThanOrEqual(MAX_PICKER_DAYS);
    for (const day of days) {
      const weekday = new Date(`${day.date}T12:00:00.000Z`).getUTCDay();
      expect(weekday).toBeGreaterThanOrEqual(1);
      expect(weekday).toBeLessThanOrEqual(5);
    }
  });

  it("drops days that are already over", () => {
    const days = buildWorkingHourDays(
      action,
      [],
      new Date("2026-11-16T18:00:00.000Z"), // 19:00 local, after closing
    );
    expect(days[0]?.date).toBe("2026-11-17");
  });
});

describe("isSlotWithinWindow", () => {
  it("accepts an offered working-hours slot", () => {
    expect(
      isSlotWithinWindow({
        action,
        date: "2026-11-17",
        time: "10:00",
        now: mondayMorning,
      }),
    ).toEqual({ ok: true });
  });

  it("rejects past, weekend, and out-of-hours selections", () => {
    const past = isSlotWithinWindow({
      action,
      date: "2026-11-13",
      time: "10:00",
      now: mondayMorning,
    });
    expect(past.ok).toBe(false);

    const weekend = isSlotWithinWindow({
      action,
      date: "2026-11-21",
      time: "10:00",
      now: mondayMorning,
    });
    expect(weekend.ok).toBe(false);

    const late = isSlotWithinWindow({
      action,
      date: "2026-11-17",
      time: "18:00",
      now: mondayMorning,
    });
    expect(late.ok).toBe(false);
  });
});
