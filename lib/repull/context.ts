import type { RepullProperty, RepullReservation } from "./types";
import { repullChannelLabel, type RepullOtaChannel } from "./channels";

const MAX_CONTEXT_CHARS = 4_000;

function line(label: string, value: unknown): string | null {
  if (value === null || value === undefined) return null;
  const text = String(value).trim();
  if (!text) return null;
  return `${label}: ${text}`;
}

function truncate(text: string, max = MAX_CONTEXT_CHARS): string {
  return text.length > max ? `${text.slice(0, max)}…` : text;
}

function formatDate(value: string | null | undefined): string | null {
  if (!value) return null;
  const parsed = Date.parse(value);
  if (!Number.isFinite(parsed)) return value;
  return new Date(parsed).toISOString().slice(0, 10);
}

function guestName(reservation: RepullReservation | null): string | null {
  if (!reservation) return null;
  if (reservation.guestName?.trim()) return reservation.guestName.trim();
  const primary = reservation.primaryGuest;
  if (!primary) return null;
  return [primary.firstName, primary.lastName].filter(Boolean).join(" ") || null;
}

/** Property details safe to inject into the AI prompt (no door codes or Wi-Fi passwords). */
export function buildPropertyContext(property: RepullProperty | null): string | null {
  if (!property) return null;

  const address = property.addressDetails?.trim() || property.address?.trim() || null;
  const parts = [
    line("Property", property.publicName ?? property.name),
    line("Address", address),
    line("City", property.city),
  ].filter((value): value is string => Boolean(value));

  return parts.length ? truncate(parts.join("\n")) : null;
}

/** Reservation details that help the agent answer guest questions. */
export function buildReservationContext(
  reservation: RepullReservation | null,
): string | null {
  if (!reservation) return null;

  const checkIn = formatDate(reservation.checkIn);
  const checkOut = formatDate(reservation.checkOut);
  const stay =
    checkIn && checkOut
      ? `${checkIn} → ${checkOut}`
      : checkIn
        ? `from ${checkIn}`
        : checkOut
          ? `until ${checkOut}`
          : null;

  const parts = [
    line("Reservation", reservation.confirmationCode ?? reservation.id),
    line("Property", reservation.listingName),
    line("Guest", guestName(reservation)),
    line("Stay", stay),
    line("Check-in time", reservation.checkInTime),
    line("Check-out time", reservation.checkOutTime),
    line("Status", reservation.statusDetail ?? reservation.status),
    line("Guest notes", reservation.guestNotes),
  ].filter((value): value is string => Boolean(value));

  return parts.length ? truncate(parts.join("\n")) : null;
}

export function buildRepullAiContext(input: {
  channel: RepullOtaChannel;
  propertyContext: string | null;
  reservationContext: string | null;
}): string | undefined {
  const header = `Guest conversation on ${repullChannelLabel(input.channel)}. Reply inside the OTA thread in the guest's language. Keep replies concise and do not include links, email addresses or phone numbers — Airbnb strips them.`;
  const body = [input.propertyContext, input.reservationContext]
    .filter((value): value is string => Boolean(value))
    .join("\n\n");

  return body ? `${header}\n\n${body}` : header;
}
