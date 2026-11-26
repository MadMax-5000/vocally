import type { BookingVertical, Channel } from "@prisma/client";

import { deliverAlert, formatBookingAlert, resolveAlertSettings } from "@/lib/alerts";
import { prisma } from "@/lib/db/prisma";
import { logServerWarning } from "@/lib/logger";
import { resolveVerticalPreset } from "@/lib/verticals";
import {
  buildHotelBookingUrl,
  formatIsoDate,
  generateBookingReference,
  validateStayRequest,
} from "@/lib/verticals/stay";
import type { ToolContext } from "@/lib/ai/tools/types";

const HOTEL_BOOKING_VERTICAL: BookingVertical = "STAY";

function stringArg(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed ? trimmed : null;
}

async function createWithUniqueReference(data: {
  orgId: string;
  agentId: string;
  sessionId: string;
  prefix: string;
  vertical: BookingVertical;
  source: Channel;
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: number;
  children: number;
  roomType: string | null;
  guestName: string;
  guestPhone: string | null;
  guestEmail: string | null;
  notes: string | null;
}) {
  for (let attempt = 0; attempt < 5; attempt++) {
    try {
      return await prisma.bookingRequest.create({
        data: {
          orgId: data.orgId,
          agentId: data.agentId,
          sessionId: data.sessionId,
          reference: generateBookingReference(data.prefix),
          vertical: data.vertical,
          source: data.source,
          checkIn: new Date(`${data.checkIn}T00:00:00.000Z`),
          checkOut: new Date(`${data.checkOut}T00:00:00.000Z`),
          nights: data.nights,
          adults: data.adults,
          children: data.children,
          roomType: data.roomType,
          guestName: data.guestName,
          guestPhone: data.guestPhone,
          guestEmail: data.guestEmail,
          notes: data.notes,
        },
      });
    } catch (err) {
      const code =
        err && typeof err === "object" && "code" in err
          ? (err as { code?: unknown }).code
          : undefined;
      if (code !== "P2002") throw err;
    }
  }
  throw new Error("Could not allocate a booking reference");
}

export async function handleCreateReservationRequest(
  args: Record<string, unknown>,
  ctx: ToolContext,
): Promise<string> {
  if (!ctx.agentId) {
    return JSON.stringify({ error: "Agent context is missing." });
  }

  const agent = await prisma.agent.findFirst({
    where: { id: ctx.agentId, orgId: ctx.orgId },
    select: {
      name: true,
      agentType: true,
      handoffAlertWhatsapp: true,
      handoffAlertEmail: true,
      handoffAlertLanguage: true,
    },
  });
  if (!agent) {
    return JSON.stringify({ error: "Agent not found." });
  }

  const preset = resolveVerticalPreset(agent.agentType);
  if (preset.bookingKind !== "STAY_REQUEST") {
    return JSON.stringify({
      error: "Stay requests are not enabled for this agent. Offer a human handoff instead.",
    });
  }

  const guestName = stringArg(args.guestName);
  if (!guestName) {
    return JSON.stringify({ error: "Guest name is required. Ask for the full name." });
  }

  const stay = validateStayRequest(
    {
      checkIn: args.checkIn,
      checkOut: args.checkOut,
      adults: args.adults,
      children: args.children,
    },
    { timezone: preset.timezone },
  );
  if (!stay.ok) {
    return JSON.stringify({ error: stay.error });
  }

  const session = await prisma.session.findFirst({
    where: { id: ctx.sessionId, orgId: ctx.orgId },
    select: { customerHandle: true, channel: true },
  });
  const source = (ctx.channel ?? session?.channel ?? "WHATSAPP") as Channel;
  const guestPhone = stringArg(args.guestPhone) ?? session?.customerHandle ?? null;

  const notes = stringArg(args.notes);
  const roomType = stringArg(args.roomType);
  const guestEmail = stringArg(args.guestEmail);

  let request;
  try {
    request = await createWithUniqueReference({
      orgId: ctx.orgId,
      agentId: ctx.agentId,
      sessionId: ctx.sessionId,
      prefix: preset.referencePrefix,
      vertical: HOTEL_BOOKING_VERTICAL,
      source,
      checkIn: stay.checkIn,
      checkOut: stay.checkOut,
      nights: stay.nights,
      adults: stay.adults,
      children: stay.children,
      roomType,
      guestName,
      guestPhone: guestPhone ? guestPhone.trim() : null,
      guestEmail,
      notes,
    });
  } catch (err) {
    logServerWarning("booking_request_create_failed", {
      error: err instanceof Error ? err.message : String(err),
    });
    return JSON.stringify({
      error: "Could not save the stay request. Apologise and offer to connect the guest with a human.",
    });
  }

  const checkInLabel = formatIsoDate(stay.checkIn);
  const checkOutLabel = formatIsoDate(stay.checkOut);
  const bookingUrl = buildHotelBookingUrl({
    checkIn: stay.checkIn,
    checkOut: stay.checkOut,
    adults: stay.adults,
    children: stay.children,
  });

  const settings = resolveAlertSettings(agent);
  const alert = formatBookingAlert({
    reference: request.reference,
    guestName,
    guestPhone: request.guestPhone,
    checkInLabel,
    checkOutLabel,
    nights: stay.nights,
    adults: stay.adults,
    children: stay.children,
    roomType,
    notes,
    sessionId: ctx.sessionId,
    language: settings.language,
  });

  await deliverAlert({
    orgId: ctx.orgId,
    agentId: ctx.agentId,
    sessionId: ctx.sessionId,
    kind: "booking",
    settings,
    ...alert,
  });

  await prisma.bookingRequest.update({
    where: { id: request.id },
    data: { notifiedAt: new Date() },
  });

  return JSON.stringify({
    success: true,
    reference: request.reference,
    checkIn: stay.checkIn,
    checkOut: stay.checkOut,
    nights: stay.nights,
    adults: stay.adults,
    children: stay.children,
    bookingUrl,
    status: "pending_human_confirmation",
    message:
      `Stay request ${request.reference} recorded for ${checkInLabel} → ${checkOutLabel} ` +
      `(${stay.nights} night${stay.nights === 1 ? "" : "s"}). ` +
      "This is a request, not a confirmed booking. Tell the guest reception will confirm, " +
      `share the reference and this link: ${bookingUrl}`,
  });
}
