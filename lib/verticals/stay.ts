import { logServerWarning } from "@/lib/logger";

/**
 * Stay (hotel) request helpers. Nights and date sanity are always computed in
 * code — the LLM only extracts what the guest said.
 */

export const STAY_TIMEZONE = "Africa/Casablanca";
export const MAX_NIGHTS = 30;
export const MAX_ADULTS = 10;
export const MAX_CHILDREN = 6;

/**
 * Verified Booking.com deep link for Le Balcon de Tanger (the hotel's own
 * allhotelsmorocco.com page resolves to this search URL). No affiliate tag.
 */
const DEFAULT_BOOKING_BASE_URL = "https://www.booking.com/searchresults.html";
const DEFAULT_CITY_DEST_ID = "-51554";
const DEFAULT_HOTEL_ID = "7686367";

export type StayInput = {
  checkIn?: unknown;
  checkOut?: unknown;
  adults?: unknown;
  children?: unknown;
};

export type StayValidation =
  | {
      ok: true;
      checkIn: string;
      checkOut: string;
      nights: number;
      adults: number;
      children: number;
    }
  | { ok: false; error: string };

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function toIsoDate(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!ISO_DATE_RE.test(trimmed)) return null;
  const date = new Date(`${trimmed}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime())) return null;
  return trimmed;
}

/** Today's calendar date in the hotel timezone, as YYYY-MM-DD. */
export function todayInTimezone(timezone = STAY_TIMEZONE, now = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const year = parts.find((p) => p.type === "year")?.value ?? "1970";
  const month = parts.find((p) => p.type === "month")?.value ?? "01";
  const day = parts.find((p) => p.type === "day")?.value ?? "01";
  return `${year}-${month}-${day}`;
}

/** Whole nights between two ISO dates (checkout is exclusive). */
export function computeNights(checkIn: string, checkOut: string): number {
  const start = Date.parse(`${checkIn}T00:00:00.000Z`);
  const end = Date.parse(`${checkOut}T00:00:00.000Z`);
  if (Number.isNaN(start) || Number.isNaN(end)) return 0;
  return Math.round((end - start) / 86_400_000);
}

function parseGuestCount(value: unknown, fallback: number): number {
  if (value === undefined || value === null || value === "") return fallback;
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return Number.NaN;
  if (!Number.isInteger(parsed)) return Number.NaN;
  return parsed;
}

export function validateStayRequest(
  input: StayInput,
  options: { timezone?: string; now?: Date } = {},
): StayValidation {
  const timezone = options.timezone ?? STAY_TIMEZONE;
  const checkIn = toIsoDate(input.checkIn);
  const checkOut = toIsoDate(input.checkOut);

  if (!checkIn) return { ok: false, error: "Check-in date is missing or invalid (YYYY-MM-DD)." };
  if (!checkOut) return { ok: false, error: "Check-out date is missing or invalid (YYYY-MM-DD)." };

  const today = todayInTimezone(timezone, options.now);
  if (checkIn < today) {
    return { ok: false, error: "Check-in cannot be in the past. Ask the guest for another arrival date." };
  }

  const nights = computeNights(checkIn, checkOut);
  if (nights <= 0) {
    return { ok: false, error: "Check-out must be after check-in. Ask the guest to confirm the dates." };
  }
  if (nights > MAX_NIGHTS) {
    return {
      ok: false,
      error: `Stays longer than ${MAX_NIGHTS} nights need our team — offer to connect the guest with a human.`,
    };
  }

  const adults = parseGuestCount(input.adults, 2);
  if (Number.isNaN(adults) || adults < 1 || adults > MAX_ADULTS) {
    return { ok: false, error: `Number of adults must be between 1 and ${MAX_ADULTS}.` };
  }

  const children = parseGuestCount(input.children, 0);
  if (Number.isNaN(children) || children < 0 || children > MAX_CHILDREN) {
    return { ok: false, error: `Number of children must be between 0 and ${MAX_CHILDREN}.` };
  }

  return { ok: true, checkIn, checkOut, nights, adults, children };
}

export function formatIsoDate(iso: string, locale = "en-GB"): string {
  const date = new Date(`${iso}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function buildHotelBookingUrl(input: {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
}): string {
  const base = process.env.STAY_BOOKING_BASE_URL?.trim() || DEFAULT_BOOKING_BASE_URL;
  const destId = process.env.STAY_BOOKING_CITY_DEST_ID?.trim() || DEFAULT_CITY_DEST_ID;
  const hotelId = process.env.STAY_BOOKING_HOTEL_ID?.trim() || DEFAULT_HOTEL_ID;

  const params = new URLSearchParams({
    dest_type: "city",
    dest_id: destId,
    checkin: input.checkIn,
    checkout: input.checkOut,
    group_adults: String(input.adults),
    group_children: String(input.children),
    no_rooms: "1",
  });
  if (hotelId) params.set("highlighted_hotels", hotelId);

  return `${base}?${params.toString()}`;
}

/** Short human reference, e.g. STAY-7F3K. Uniqueness is enforced by the DB. */
export function generateBookingReference(prefix: string): string {
  const alphabet = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  let code = "";
  for (let i = 0; i < 4; i++) {
    code += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `${prefix}-${code}`;
}

export function safeLogStayFailure(reason: string) {
  logServerWarning("stay_request_rejected", { reason });
}
