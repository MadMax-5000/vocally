import type { AgentType } from "@prisma/client";

/**
 * How an agent fulfils a booking intent.
 *
 * - STAY_REQUEST — collect a hotel stay request, a human confirms it. The AI
 *   never claims availability or confirms a reservation.
 * - APPOINTMENT — slot-based booking through the existing appointment tool.
 * - VIEWING — collect a property viewing request for a human to confirm.
 * - NONE — no booking tooling; lead capture only.
 */
export type BookingKind = "STAY_REQUEST" | "APPOINTMENT" | "VIEWING" | "NONE";

export type CollectionField = {
  key: string;
  label: string;
  required: boolean;
};

export type VerticalPreset = {
  id: "hotel" | "clinic" | "real_estate" | "generic";
  label: string;
  agentTypes: AgentType[];
  bookingKind: BookingKind;
  /** Prefix for the human-friendly reference shown to the customer. */
  referencePrefix: string;
  timezone: string;
  /** Ordered list of fields the AI must collect before submitting. */
  collectionOrder: CollectionField[];
  /** Customer-facing name of the thing being requested. */
  requestNoun: string;
};
