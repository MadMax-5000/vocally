import { decryptToken, encryptToken } from "@/lib/crypto/token-encryption";
import type { ResolvedBookAppointmentAction } from "@/lib/deploy/book-appointment-action";

import type {
  BookCalendarSlotInput,
  BookCalendarSlotResult,
  CalendarClient,
  CalendarConnectionRecord,
  CalendarSlot,
  ListCalendarSlotsInput,
} from "../types";
import { CalendarSlotTakenError } from "../types";

const SLOTS_API_VERSION = "2024-09-04";
const BOOKING_API_VERSION = "2026-02-25";
const EVENT_TYPES_API_VERSION = "2026-06-12";

export type CalcomEventType = { uri: string; name: string; duration: number | null };

type CalcomEnvelope<T> = {
  status?: string;
  data?: T;
  error?: { message?: string; code?: string } | string;
};

type CalcomRequestInit = RequestInit & { apiVersion?: string };

/** Self-hosted Cal.com instances point this at their own API origin. */
export function calcomApiBase(): string {
  return (process.env.CALCOM_API_BASE?.trim() || "https://api.cal.com").replace(/\/+$/, "");
}

export function encryptCalcomApiKey(apiKey: string): string {
  return encryptToken(apiKey);
}

export function getCalcomApiKey(connection: CalendarConnectionRecord): string {
  return decryptToken(connection.refreshTokenEnc);
}

function errorMessage(json: CalcomEnvelope<unknown>, fallback: string): string {
  const raw = json.error;
  if (typeof raw === "string" && raw.trim()) return raw.trim();
  const message = typeof raw === "object" ? raw?.message?.trim() : undefined;
  return message || fallback;
}

async function readJson<T>(res: Response): Promise<T> {
  try {
    return (await res.json()) as T;
  } catch {
    return {} as T;
  }
}

async function calcomFetch(
  apiKey: string,
  path: string,
  init: CalcomRequestInit = {},
): Promise<Response> {
  const { apiVersion, ...rest } = init;
  return fetch(`${calcomApiBase()}${path}`, {
    ...rest,
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      ...(apiVersion ? { "cal-api-version": apiVersion } : {}),
      ...(rest.headers ?? {}),
    },
  });
}

export async function getCalcomMe(apiKey: string): Promise<{
  email: string | null;
  username: string | null;
  timeZone: string | null;
}> {
  const res = await calcomFetch(apiKey, "/v2/me");
  const json = await readJson<
    CalcomEnvelope<{ email?: string; username?: string | null; timeZone?: string }>
  >(res);
  if (!res.ok || !json.data) {
    throw new Error(
      res.status === 401 || res.status === 403
        ? "Cal.com rejected that API key."
        : "Could not load the Cal.com account.",
    );
  }
  return {
    email: json.data.email ?? null,
    username: json.data.username ?? null,
    timeZone: json.data.timeZone ?? null,
  };
}

type CalcomRawEventType = {
  id?: number;
  title?: string;
  lengthInMinutes?: number;
};

/** API v2 returns a flat list; older/self-hosted servers return grouped rows. */
function flattenEventTypes(data: unknown): CalcomRawEventType[] {
  if (Array.isArray(data)) return data as CalcomRawEventType[];
  const groups = (data as { eventTypeGroups?: { eventTypes?: CalcomRawEventType[] }[] })
    ?.eventTypeGroups;
  if (!Array.isArray(groups)) return [];
  return groups.flatMap((group) => group.eventTypes ?? []);
}

export async function listCalcomEventTypes(
  connection: CalendarConnectionRecord,
): Promise<CalcomEventType[]> {
  const res = await calcomFetch(getCalcomApiKey(connection), "/v2/event-types", {
    apiVersion: EVENT_TYPES_API_VERSION,
  });
  const json = await readJson<CalcomEnvelope<unknown>>(res);
  if (!res.ok) {
    throw new Error(
      res.status === 401 || res.status === 403
        ? "Cal.com rejected that API key."
        : errorMessage(json, "Could not load Cal.com event types."),
    );
  }
  return flattenEventTypes(json.data).flatMap((item) => {
    if (typeof item.id !== "number") return [];
    return [
      {
        uri: String(item.id),
        name: item.title?.trim() || `Event type ${item.id}`,
        duration: typeof item.lengthInMinutes === "number" ? item.lengthInMinutes : null,
      },
    ];
  });
}

export function createCalcomClient(
  connection: CalendarConnectionRecord,
  action: ResolvedBookAppointmentAction,
): CalendarClient {
  function eventTypeId(): number {
    const id = Number(action.eventTypeUri);
    if (!Number.isInteger(id) || id <= 0) {
      throw new Error("Select a Cal.com event type in the dashboard before booking.");
    }
    return id;
  }

  return {
    async listSlots(input: ListCalendarSlotsInput): Promise<CalendarSlot[]> {
      const params = new URLSearchParams({
        eventTypeId: String(eventTypeId()),
        start: input.from.toISOString(),
        end: input.to.toISOString(),
        timeZone: action.timezone,
        format: "range",
      });
      const res = await calcomFetch(getCalcomApiKey(connection), `/v2/slots?${params.toString()}`, {
        apiVersion: SLOTS_API_VERSION,
      });
      const json = await readJson<
        CalcomEnvelope<Record<string, { start?: string; end?: string }[]>>
      >(res);
      if (!res.ok || !json.data) {
        throw new Error(errorMessage(json, "Could not load Cal.com availability."));
      }

      const now = input.now ?? new Date();
      return Object.values(json.data)
        .flatMap((items) =>
          (items ?? []).flatMap((item): CalendarSlot[] => {
            if (!item?.start) return [];
            const start = new Date(item.start);
            if (Number.isNaN(start.getTime()) || start < now) return [];
            const end = item.end ? new Date(item.end) : null;
            return [
              {
                start,
                end:
                  end && !Number.isNaN(end.getTime())
                    ? end
                    : new Date(start.getTime() + action.durationMinutes * 60_000),
              },
            ];
          }),
        )
        .slice(0, 12);
    },

    async bookSlot(input: BookCalendarSlotInput): Promise<BookCalendarSlotResult> {
      const email = input.customerEmail?.trim();
      if (!email) {
        throw new Error("Customer email is required to book on Cal.com.");
      }

      const res = await calcomFetch(getCalcomApiKey(connection), "/v2/bookings", {
        apiVersion: BOOKING_API_VERSION,
        method: "POST",
        body: JSON.stringify({
          start: input.start.toISOString(),
          eventTypeId: eventTypeId(),
          attendee: {
            name: input.customerName,
            email,
            timeZone: action.timezone,
          },
          metadata: input.notes ? { notes: input.notes.slice(0, 500) } : undefined,
        }),
      });
      const json = await readJson<CalcomEnvelope<{ uid?: string }>>(res);
      if (!res.ok || !json.data?.uid) {
        const message = errorMessage(json, "Cal.com booking failed.");
        if (
          res.status === 409 ||
          /no_available|not available|already|conflict|taken/i.test(message)
        ) {
          throw new CalendarSlotTakenError();
        }
        throw new Error(message);
      }
      return { eventId: json.data.uid };
    },
  };
}
