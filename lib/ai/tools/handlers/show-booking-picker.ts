import {
  buildBookingPickerBlock,
  MAX_PICKER_DAYS,
} from "@/lib/chat/booking-block";
import type { ChatTimeSlotPickerUi } from "@/lib/chat/ui-blocks";
import { loadLocalBusyIntervals } from "@/lib/booking/slot-booking";
import { isExternalCalendarConfigured } from "@/lib/deploy/book-appointment-action";
import {
  isExternalCalendarActive,
} from "@/lib/calendar/service";
import type { ToolContext } from "@/lib/ai/tools/types";

/** One pending picker per session; processMessage drains it after the reply. */
export const bookingPickerStore = new Map<string, ChatTimeSlotPickerUi>();

export async function handleShowBookingPicker(
  _args: Record<string, unknown>,
  ctx: ToolContext,
): Promise<string> {
  const action = ctx.bookAppointment;
  if (!action?.enabled) {
    return JSON.stringify({
      error: "Appointment booking is not enabled for this agent.",
    });
  }

  if (ctx.channel === "VOICE") {
    return JSON.stringify({
      error:
        "Visual pickers are not available on phone calls. Offer times verbally and use book_appointment.",
    });
  }

  const connection = ctx.calendarConnection ?? null;
  if (isExternalCalendarConfigured(action) && !isExternalCalendarActive(action, connection)) {
    return JSON.stringify({
      error:
        "The connected calendar is unavailable, so the interactive picker cannot be shown. Ask the customer for a preferred day and time instead.",
    });
  }

  const now = new Date();
  const to = new Date(now.getTime() + action.maxDaysAhead * 24 * 60 * 60_000);

  let busy: Awaited<ReturnType<typeof loadLocalBusyIntervals>> = [];
  if (!isExternalCalendarActive(action, connection)) {
    busy = await loadLocalBusyIntervals({
      orgId: ctx.orgId,
      timezone: action.timezone,
      durationMinutes: action.durationMinutes,
      from: now,
      to,
    });
  }

  const block = await buildBookingPickerBlock({
    action,
    connection,
    busy,
    now,
  });

  if (!block) {
    return JSON.stringify({
      status: "no_availability",
      message: `No times are open in the next ${Math.min(action.maxDaysAhead, MAX_PICKER_DAYS)} days. Tell the customer there is no availability and offer to have the team follow up. Do not invent times.`,
    });
  }

  bookingPickerStore.set(ctx.sessionId, block);

  const firstDay = block.days[0];
  return JSON.stringify({
    status: "picker_shown",
    blockId: block.blockId,
    timezone: block.timezone,
    dayCount: block.days.length,
    firstAvailable: firstDay
      ? { date: firstDay.date, firstTimes: firstDay.slots.slice(0, 3) }
      : null,
    message:
      "The interactive time picker is now visible to the customer. Tell them in one short sentence to pick a slot in the picker. Do not list every time, do not ask for a date or time in text, and do not call book_appointment for this choice — the picker sends it.",
  });
}
