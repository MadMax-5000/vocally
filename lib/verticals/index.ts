import type { AgentType } from "@prisma/client";

import { STAY_TIMEZONE } from "@/lib/verticals/stay";
import type { VerticalPreset } from "@/lib/verticals/types";

const HOTEL: VerticalPreset = {
  id: "hotel",
  label: "Hotel / hospitality",
  agentTypes: ["HOSPITALITY_TRAVEL"],
  bookingKind: "STAY_REQUEST",
  referencePrefix: "STAY",
  timezone: STAY_TIMEZONE,
  collectionOrder: [
    { key: "checkIn", label: "arrival date", required: true },
    { key: "checkOut", label: "departure date", required: true },
    { key: "adults", label: "number of adults", required: true },
    { key: "children", label: "number of children", required: false },
    { key: "roomType", label: "room preference", required: false },
    { key: "guestName", label: "guest full name", required: true },
    { key: "guestEmail", label: "guest email", required: false },
  ],
  requestNoun: "stay request",
};

const CLINIC: VerticalPreset = {
  id: "clinic",
  label: "Clinic / medical",
  agentTypes: ["HEALTHCARE_MEDICAL"],
  bookingKind: "APPOINTMENT",
  referencePrefix: "APPT",
  timezone: "Africa/Casablanca",
  collectionOrder: [
    { key: "service", label: "reason for the visit", required: true },
    { key: "date", label: "preferred date", required: true },
    { key: "time", label: "preferred time", required: true },
    { key: "guestName", label: "patient full name", required: true },
    { key: "guestPhone", label: "phone number", required: true },
  ],
  requestNoun: "appointment",
};

const REAL_ESTATE: VerticalPreset = {
  id: "real_estate",
  label: "Real estate",
  agentTypes: ["REAL_ESTATE"],
  bookingKind: "VIEWING",
  referencePrefix: "VIEW",
  timezone: "Africa/Casablanca",
  collectionOrder: [
    { key: "propertyRef", label: "property or reference", required: true },
    { key: "date", label: "preferred visit date", required: true },
    { key: "time", label: "preferred visit time", required: false },
    { key: "guestName", label: "full name", required: true },
    { key: "guestPhone", label: "phone number", required: true },
  ],
  requestNoun: "viewing request",
};

const GENERIC: VerticalPreset = {
  id: "generic",
  label: "General",
  agentTypes: [],
  bookingKind: "NONE",
  referencePrefix: "REQ",
  timezone: "Africa/Casablanca",
  collectionOrder: [],
  requestNoun: "request",
};

const PRESETS: VerticalPreset[] = [HOTEL, CLINIC, REAL_ESTATE, GENERIC];

export function getVerticalPreset(id: VerticalPreset["id"]): VerticalPreset {
  return PRESETS.find((preset) => preset.id === id) ?? GENERIC;
}

export function resolveVerticalPreset(agentType: AgentType | null | undefined): VerticalPreset {
  if (!agentType) return GENERIC;
  return PRESETS.find((preset) => preset.agentTypes.includes(agentType)) ?? GENERIC;
}

export function buildVerticalPromptSection(preset: VerticalPreset): string {
  if (preset.bookingKind === "STAY_REQUEST") {
    return [
      "STAY REQUESTS (hotel)",
      "- You have no live availability, no prices and no channel manager. Never say a room is available, never quote a firm price, never say a booking is confirmed or guaranteed.",
      "- When a guest wants to book, collect one field at a time, in this order: arrival date, departure date, adults, children, room preference (optional), guest full name, email (optional). Accept natural language (\"tomorrow\", \"next Friday\") and convert it using the current date above.",
      "- Never invent dates. If the guest is vague, ask a clarifying question.",
      "- When you have arrival, departure and guest counts, show a short summary and ask the guest to confirm it.",
      "- Only after the guest confirms, call create_reservation_request once. Do not call it twice for the same stay.",
      "- After a successful call, reply with the reference code, say that reception will confirm the stay (it is a request, not a confirmed booking), and include the booking link returned by the tool.",
      "- If the guest asks for a firm price, availability, airport pickup or special arrangements you cannot guarantee, offer to connect them with a human using the handoff.",
    ].join("\n");
  }

  if (preset.bookingKind === "VIEWING") {
    return [
      "VIEWING REQUESTS (real estate)",
      "- Collect the property the guest is interested in, a preferred visit date/time, their name and phone number, one question at a time.",
      "- Do not confirm the visit yourself: submit the request and tell the guest the team will confirm the exact time.",
    ].join("\n");
  }

  return "";
}
