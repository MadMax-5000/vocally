"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { prisma } from "@/lib/db/prisma";
import { getOrgPrismaId } from "@/lib/server/organization";

const listSchema = z.object({
  agentId: z.string().optional(),
  status: z
    .enum(["PENDING", "CONFIRMED", "DECLINED", "CANCELLED", "EXPIRED"])
    .optional(),
  limit: z.number().int().min(1).max(100).optional(),
  offset: z.number().int().min(0).optional(),
});

const statusSchema = z.enum([
  "PENDING",
  "CONFIRMED",
  "DECLINED",
  "CANCELLED",
  "EXPIRED",
]);

export type ReservationStatus = z.infer<typeof statusSchema>;

export type ReservationRow = {
  id: string;
  reference: string;
  status: ReservationStatus;
  guestName: string;
  guestPhone: string | null;
  guestEmail: string | null;
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: number;
  children: number | null;
  roomType: string | null;
  boardType: string | null;
  notes: string | null;
  source: string;
  agentId: string;
  agentName: string;
  sessionId: string | null;
  createdAt: string;
};

export async function listReservations(
  input?: z.infer<typeof listSchema>,
): Promise<
  | { success: true; data: { rows: ReservationRow[]; total: number } }
  | { success: false; error: string }
> {
  try {
    const orgId = await getOrgPrismaId();
    if (!orgId) return { success: false, error: "Unauthorized" };

    const filters = listSchema.parse(input ?? {});
    const where = {
      orgId,
      ...(filters.agentId ? { agentId: filters.agentId } : {}),
      ...(filters.status ? { status: filters.status } : {}),
    };

    const [rows, total] = await Promise.all([
      prisma.bookingRequest.findMany({
        where,
        orderBy: { createdAt: "desc" },
        take: filters.limit ?? 50,
        skip: filters.offset ?? 0,
        select: {
          id: true,
          reference: true,
          status: true,
          guestName: true,
          guestPhone: true,
          guestEmail: true,
          checkIn: true,
          checkOut: true,
          nights: true,
          adults: true,
          children: true,
          roomType: true,
          boardType: true,
          notes: true,
          source: true,
          agentId: true,
          sessionId: true,
          createdAt: true,
          agent: { select: { name: true } },
        },
      }),
      prisma.bookingRequest.count({ where }),
    ]);

    return {
      success: true,
      data: {
        total,
        rows: rows.map((row) => ({
          id: row.id,
          reference: row.reference,
          status: row.status,
          guestName: row.guestName,
          guestPhone: row.guestPhone,
          guestEmail: row.guestEmail,
          checkIn: (row.checkIn ?? row.createdAt).toISOString(),
          checkOut: (row.checkOut ?? row.createdAt).toISOString(),
          nights: row.nights ?? 0,
          adults: row.adults ?? 0,
          children: row.children,
          roomType: row.roomType,
          boardType: row.boardType,
          notes: row.notes,
          source: row.source,
          agentId: row.agentId,
          agentName: row.agent.name,
          sessionId: row.sessionId,
          createdAt: row.createdAt.toISOString(),
        })),
      },
    };
  } catch {
    return { success: false, error: "Failed to load reservations" };
  }
}

export async function updateReservationStatus(
  id: string,
  status: ReservationStatus,
): Promise<{ success: true } | { success: false; error: string }> {
  try {
    const orgId = await getOrgPrismaId();
    if (!orgId) return { success: false, error: "Unauthorized" };

    const parsedStatus = statusSchema.safeParse(status);
    if (!parsedStatus.success) {
      return { success: false, error: "Invalid status" };
    }

    const updated = await prisma.bookingRequest.updateMany({
      where: { id, orgId },
      data: {
        status: parsedStatus.data,
        decidedAt: new Date(),
      },
    });
    if (updated.count === 0) {
      return { success: false, error: "Reservation not found" };
    }

    revalidatePath("/dashboard/reservations");
    return { success: true };
  } catch {
    return { success: false, error: "Could not update the reservation" };
  }
}
