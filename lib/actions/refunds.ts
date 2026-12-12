"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { prisma } from "@/lib/db/prisma";
import { executeRefundRequest } from "@/lib/refunds/service";
import { getOrgPrismaId } from "@/lib/server/organization";

const statusSchema = z.enum(["PENDING", "APPROVED", "REJECTED", "EXECUTED", "FAILED"]);

export type RefundStatus = z.infer<typeof statusSchema>;

const listSchema = z.object({
  status: statusSchema.optional(),
  limit: z.number().int().min(1).max(100).optional(),
});

export type RefundRequestRow = {
  id: string;
  orderNumber: string;
  customerEmail: string | null;
  amount: number;
  currency: string;
  reason: string;
  status: RefundStatus;
  error: string | null;
  agentName: string;
  sessionId: string | null;
  createdAt: string;
  decidedAt: string | null;
  executedAt: string | null;
};

export async function listRefundRequests(
  input?: z.infer<typeof listSchema>,
): Promise<
  | { success: true; data: { rows: RefundRequestRow[]; total: number } }
  | { success: false; error: string }
> {
  try {
    const orgId = await getOrgPrismaId();
    if (!orgId) return { success: false, error: "Unauthorized" };

    const filters = listSchema.parse(input ?? {});
    const where = { orgId, ...(filters.status ? { status: filters.status } : {}) };

    const [rows, total] = await Promise.all([
      prisma.refundRequest.findMany({
        where,
        orderBy: { createdAt: "desc" },
        take: filters.limit ?? 50,
        select: {
          id: true,
          orderNumber: true,
          customerEmail: true,
          amount: true,
          currency: true,
          reason: true,
          status: true,
          error: true,
          sessionId: true,
          createdAt: true,
          decidedAt: true,
          executedAt: true,
          agent: { select: { name: true } },
        },
      }),
      prisma.refundRequest.count({ where }),
    ]);

    return {
      success: true,
      data: {
        total,
        rows: rows.map((row) => ({
          id: row.id,
          orderNumber: row.orderNumber,
          customerEmail: row.customerEmail,
          amount: row.amount.toNumber(),
          currency: row.currency,
          reason: row.reason,
          status: row.status,
          error: row.error,
          agentName: row.agent.name,
          sessionId: row.sessionId,
          createdAt: row.createdAt.toISOString(),
          decidedAt: row.decidedAt?.toISOString() ?? null,
          executedAt: row.executedAt?.toISOString() ?? null,
        })),
      },
    };
  } catch {
    return { success: false, error: "Failed to load refund requests" };
  }
}

export async function approveRefundRequest(
  id: string,
): Promise<{ success: true } | { success: false; error: string }> {
  try {
    const orgId = await getOrgPrismaId();
    if (!orgId) return { success: false, error: "Unauthorized" };

    const row = await prisma.refundRequest.findFirst({
      where: { id, orgId },
      select: { id: true, status: true },
    });
    if (!row) return { success: false, error: "Refund request not found" };
    if (row.status !== "PENDING") {
      return { success: false, error: "This request was already decided" };
    }

    await prisma.refundRequest.update({
      where: { id: row.id },
      data: { status: "APPROVED", decidedAt: new Date(), decidedBy: "dashboard" },
    });

    const result = await executeRefundRequest(row.id);
    revalidatePath("/dashboard/refunds");
    if (!result.ok) return { success: false, error: result.error };
    return { success: true };
  } catch {
    return { success: false, error: "Failed to approve the refund" };
  }
}

export async function rejectRefundRequest(
  id: string,
): Promise<{ success: true } | { success: false; error: string }> {
  try {
    const orgId = await getOrgPrismaId();
    if (!orgId) return { success: false, error: "Unauthorized" };

    const updated = await prisma.refundRequest.updateMany({
      where: { id, orgId, status: "PENDING" },
      data: { status: "REJECTED", decidedAt: new Date(), decidedBy: "dashboard" },
    });
    if (updated.count === 0) {
      return { success: false, error: "Refund request not found or already decided" };
    }

    revalidatePath("/dashboard/refunds");
    return { success: true };
  } catch {
    return { success: false, error: "Failed to reject the refund" };
  }
}
