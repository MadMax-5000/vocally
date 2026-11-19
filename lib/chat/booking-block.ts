import { randomUUID } from "node:crypto";

import {
  isExternalCalendarActive,
  listExternalSlots,
} from "@/lib/calendar/service";
import {
  addMinutes,
  eachYmdInRange,
  formatInTimeZone,
  intervalsOverlap,
  parseHhMm,
  weekdayInTimeZone,
  zonedWallClockToUtc,
} from "@/lib/calendar/slots";
import type {
  CalendarBusyInterval,
  CalendarConnectionRecord,
} from "@/lib/calendar/types";
import type { ResolvedBookAppointmentAction } from "@/lib/deploy/book-appointment-action";
import type { ChatTimeSlotDay, ChatTimeSlotPickerUi } from "@/lib/chat/ui-blocks";

/** Days shown in the picker strip (one week of choices). */
export const MAX_PICKER_DAYS = 7;
/** Three rows of three buttons in the picker grid. */
export const MAX_PICKER_SLOTS_PER_DAY = 9;

function isBusy(
  start: Date,
  end: Date,
  busy: CalendarBusyInterval[],
): boolean {
  return busy.some((block) => intervalsOverlap(start, end, block.start, block.end));
}

function bookingWindow(
  action: ResolvedBookAppointmentAction,
  now: Date,
): { from: Date; to: Date } {
  return { from: now, to: addMinutes(now, action.maxDaysAhead * 24 * 60) };
}

/**
 * Slots derived from the agent's working hours. Pure: pass the intervals that
 * are already booked so the picker does not offer them again.
 */
export function buildWorkingHourDays(
  action: ResolvedBookAppointmentAction,
  busy: CalendarBusyInterval[] = [],
  now: Date = new Date(),
): ChatTimeSlotDay[] {
  const { from, to } = bookingWindow(action, now);
  const days: ChatTimeSlotDay[] = [];

  for (const ymd of eachYmdInRange(from, to, action.timezone)) {
    if (days.length >= MAX_PICKER_DAYS) break;

    const dayStart = zonedWallClockToUtc(
      ymd,
      action.workingHours.start,
      action.timezone,
    );
    const weekday = weekdayInTimeZone(dayStart, action.timezone);
    if (!action.workingHours.days.includes(weekday)) continue;

    const dayEnd = zonedWallClockToUtc(
      ymd,
      action.workingHours.end,
      action.timezone,
    );
    const slots: string[] = [];
    let cursor = dayStart;

    while (slots.length < MAX_PICKER_SLOTS_PER_DAY) {
      const end = addMinutes(cursor, action.durationMinutes);
      if (end > dayEnd) break;
      if (cursor >= now && cursor <= to && !isBusy(cursor, end, busy)) {
        slots.push(formatInTimeZone(cursor, action.timezone).time);
      }
      cursor = addMinutes(cursor, action.slotIntervalMinutes);
    }

    if (slots.length > 0) days.push({ date: ymd, slots });
  }

  return days;
}

async function buildExternalDays(
  action: ResolvedBookAppointmentAction,
  connection: CalendarConnectionRecord,
  now: Date,
): Promise<ChatTimeSlotDay[]> {
  const { from, to } = bookingWindow(action, now);
  const slots = await listExternalSlots(action, connection, { from, to, now });

  const byDate = new Map<string, string[]>();
  for (const slot of slots) {
    const { date, time } = formatInTimeZone(slot.start, action.timezone);
    const times = byDate.get(date) ?? [];
    if (times.includes(time) || times.length >= MAX_PICKER_SLOTS_PER_DAY) {
      continue;
    }
    times.push(time);
    byDate.set(date, times);
  }

  return Array.from(byDate.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(0, MAX_PICKER_DAYS)
    .map(([date, times]) => ({ date, slots: [...times].sort() }));
}

export type BuildBookingPickerInput = {
  action: ResolvedBookAppointmentAction;
  connection?: CalendarConnectionRecord | null;
  /** Local appointments already booked (ignored when a calendar is connected). */
  busy?: CalendarBusyInterval[];
  now?: Date;
};

export async function buildBookingPickerBlock(
  input: BuildBookingPickerInput,
): Promise<ChatTimeSlotPickerUi | null> {
  const { action, connection = null, busy = [], now = new Date() } = input;
  if (!action.enabled) return null;

  let days: ChatTimeSlotDay[];
  if (connection && isExternalCalendarActive(action, connection)) {
    days = await buildExternalDays(action, connection, now);
  } else {
    days = buildWorkingHourDays(action, busy, now);
  }

  if (days.length === 0) return null;

  return {
    type: "time_slots",
    blockId: randomUUID(),
    timezone: action.timezone,
    durationMinutes: action.durationMinutes,
    days,
  };
}

/**
 * Rejects a selection that was never offered (tampered payload, stale block,
 * closed day, past time).
 */
export function isSlotWithinWindow(input: {
  action: ResolvedBookAppointmentAction;
  date: string;
  time: string;
  now?: Date;
  /** External calendars decide real availability; skip local working-hours rules. */
  enforceWorkingHours?: boolean;
}): { ok: true } | { ok: false; error: string } {
  const {
    action,
    date,
    time,
    now = new Date(),
    enforceWorkingHours = true,
  } = input;

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return { ok: false, error: "That date is not valid." };
  }
  if (!parseHhMm(time)) {
    return { ok: false, error: "That time is not valid." };
  }

  let start: Date;
  try {
    start = zonedWallClockToUtc(date, time, action.timezone);
  } catch {
    return { ok: false, error: "That date or time is not valid." };
  }

  if (start < now) {
    return { ok: false, error: "That time has already passed." };
  }
  const { to } = bookingWindow(action, now);
  if (start > to) {
    return { ok: false, error: "That date is further out than we book." };
  }

  if (enforceWorkingHours) {
    const weekday = weekdayInTimeZone(start, action.timezone);
    if (!action.workingHours.days.includes(weekday)) {
      return { ok: false, error: "We do not take bookings on that day." };
    }

    const dayStart = zonedWallClockToUtc(
      date,
      action.workingHours.start,
      action.timezone,
    );
    const dayEnd = zonedWallClockToUtc(
      date,
      action.workingHours.end,
      action.timezone,
    );
    const end = addMinutes(start, action.durationMinutes);
    if (start < dayStart || end > dayEnd) {
      return { ok: false, error: "That time is outside our booking hours." };
    }
  }

  return { ok: true };
}

/** Human label for logs and confirmations, e.g. "Monday 18 November at 15:30". */
export function formatSlotSummary(
  date: string,
  time: string,
  timeZone: string,
): string {
  let dayLabel = date;
  try {
    const start = zonedWallClockToUtc(date, time, timeZone);
    dayLabel = new Intl.DateTimeFormat("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      timeZone,
    }).format(start);
  } catch {
    // Fall back to the raw date below.
  }
  return `${dayLabel} at ${time}`;
}

/** Text rendering used where no interactive block can be sent (e.g. no Flow). */
export function formatBookingBlockAsText(
  block: ChatTimeSlotPickerUi,
  maxDays = 5,
): string {
  return block.days
    .slice(0, maxDays)
    .map((day) => {
      let label = day.date;
      try {
        label = new Intl.DateTimeFormat("en-GB", {
          weekday: "short",
          day: "numeric",
          month: "short",
          timeZone: "UTC",
        }).format(new Date(`${day.date}T00:00:00.000Z`));
      } catch {
        // Keep the raw date.
      }
      return `- ${label}: ${day.slots.join(", ")}`;
    })
    .join("\n");
}
