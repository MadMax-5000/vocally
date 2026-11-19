import type { CalendarBusyInterval } from "@/lib/calendar/types";
import {
  isExternalCalendarActive,
  loadCalendarConnection,
} from "@/lib/calendar/service";
import {
  addMinutes,
  parseHhMm,
  ymdInTimeZone,
  zonedWallClockToUtc,
} from "@/lib/calendar/slots";
import { handleBookAppointment } from "@/lib/ai/tools/handlers";
import type { ToolContext } from "@/lib/ai/tools/types";
import { formatSlotSummary, isSlotWithinWindow } from "@/lib/chat/booking-block";
import { prisma } from "@/lib/db/prisma";
import { resolveBookAppointmentAction } from "@/lib/deploy/book-appointment-action";

export type BookSlotFromPickerInput = {
  orgId: string;
  agentId: string;
  sessionId: string;
  date: string;
  time: string;
  customerName?: string | null;
  customerEmail?: string | null;
};

export type BookSlotFromPickerResult =
  | {
      ok: true;
      appointmentId: string;
      date: string;
      time: string;
      formatted: string;
    }
  | {
      ok: false;
      error: string;
      /** The visitor can pick another slot (taken, stale) vs. a hard failure. */
      retryable: boolean;
    };

const PICKER_NOTE = "Booked from the interactive time picker";

/**
 * Confirmed Anselio appointments for the org, as busy intervals, so the picker
 * can skip them even when no external calendar is connected.
 */
export async function loadLocalBusyIntervals(input: {
  orgId: string;
  timezone: string;
  durationMinutes: number;
  from: Date;
  to: Date;
}): Promise<CalendarBusyInterval[]> {
  const firstYmd = ymdInTimeZone(input.from, input.timezone);
  const lastYmd = ymdInTimeZone(input.to, input.timezone);

  const rows = await prisma.appointment.findMany({
    where: {
      orgId: input.orgId,
      status: "CONFIRMED",
      date: {
        gte: new Date(`${firstYmd}T00:00:00.000Z`),
        lte: new Date(`${lastYmd}T00:00:00.000Z`),
      },
    },
    select: { date: true, time: true, durationMinutes: true },
  });

  return rows.flatMap((row) => {
    if (!parseHhMm(row.time)) return [];
    const ymd = row.date.toISOString().slice(0, 10);
    try {
      const start = zonedWallClockToUtc(ymd, row.time, input.timezone);
      return [
        {
          start,
          end: addMinutes(start, row.durationMinutes ?? input.durationMinutes),
        },
      ];
    } catch {
      return [];
    }
  });
}

/**
 * Books a slot the visitor picked in a UI block. Reuses the `book_appointment`
 * tool handler so calendar writes, notifications, and validation stay in one place.
 */
export async function bookSlotFromPicker(
  input: BookSlotFromPickerInput,
): Promise<BookSlotFromPickerResult> {
  const agent = await prisma.agent.findFirst({
    where: { id: input.agentId, orgId: input.orgId },
    include: {
      channels: { select: { channel: true, enabled: true, config: true } },
    },
  });

  if (!agent) {
    return { ok: false, error: "Agent not found", retryable: false };
  }

  const action = resolveBookAppointmentAction(agent.channels);
  if (!action.enabled) {
    return {
      ok: false,
      error: "Appointment booking is not available right now.",
      retryable: false,
    };
  }

  const connection = await loadCalendarConnection(input.agentId, input.orgId);

  const windowCheck = isSlotWithinWindow({
    action,
    date: input.date,
    time: input.time,
    enforceWorkingHours: !isExternalCalendarActive(action, connection),
  });
  if (!windowCheck.ok) {
    return { ok: false, error: windowCheck.error, retryable: true };
  }

  // Double-submits (fast taps, retries) must not create a second appointment.
  const alreadyBooked = await prisma.appointment.findFirst({
    where: {
      orgId: input.orgId,
      sessionId: input.sessionId,
      time: input.time,
      date: new Date(`${input.date}T00:00:00.000Z`),
      status: "CONFIRMED",
    },
    select: { id: true },
  });
  if (alreadyBooked) {
    return {
      ok: true,
      appointmentId: alreadyBooked.id,
      date: input.date,
      time: input.time,
      formatted: formatSlotSummary(input.date, input.time, action.timezone),
    };
  }
  const lead = await prisma.agentLead.findUnique({
    where: {
      agentId_sessionId: { agentId: input.agentId, sessionId: input.sessionId },
    },
    select: { name: true, email: true },
  });

  const customerName =
    input.customerName?.trim() || lead?.name?.trim() || "Chat visitor";
  const customerEmail =
    input.customerEmail?.trim() || lead?.email?.trim() || undefined;

  const ctx: ToolContext = {
    orgId: input.orgId,
    agentId: input.agentId,
    sessionId: input.sessionId,
    bookAppointment: action,
    calendarConnection: connection,
  };

  const raw = await handleBookAppointment(
    {
      date: input.date,
      time: input.time,
      customerName,
      notes: PICKER_NOTE,
      ...(customerEmail ? { customerEmail } : {}),
    },
    ctx,
  );

  let parsed: { success?: boolean; appointmentId?: string; error?: string } = {};
  try {
    parsed = JSON.parse(raw) as typeof parsed;
  } catch {
    parsed = {};
  }

  if (parsed.success !== true) {
    return {
      ok: false,
      error: parsed.error ?? "We could not book that time. Please pick another.",
      retryable: true,
    };
  }

  return {
    ok: true,
    appointmentId: parsed.appointmentId ?? "",
    date: input.date,
    time: input.time,
    formatted: formatSlotSummary(input.date, input.time, action.timezone),
  };
}
