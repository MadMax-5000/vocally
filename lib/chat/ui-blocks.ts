import type { ChatFormUi } from "@/lib/chat/form-ui";

/**
 * A day of bookable times, already rendered in the agent's booking timezone.
 * Slots are `HH:MM` 24-hour wall-clock strings; the widget formats them for the visitor.
 */
export type ChatTimeSlotDay = {
  /** YYYY-MM-DD */
  date: string;
  slots: string[];
};

/**
 * Interactive calendar + time-slot picker block (web chat) mirrored by a
 * WhatsApp Flow on the WhatsApp channel. Blocks are ephemeral: they are attached
 * to the bot message that produced them and are not persisted on Message rows.
 */
export type ChatTimeSlotPickerUi = {
  type: "time_slots";
  /** Stable id used to correlate the visitor's selection with this block. */
  blockId: string;
  timezone: string;
  durationMinutes: number;
  days: ChatTimeSlotDay[];
};

export type ChatUi = ChatFormUi | ChatTimeSlotPickerUi;

export function isChatFormUi(ui: ChatUi | null | undefined): ui is ChatFormUi {
  return ui?.type === "form";
}

export function isTimeSlotPickerUi(
  ui: ChatUi | null | undefined,
): ui is ChatTimeSlotPickerUi {
  return ui?.type === "time_slots";
}
