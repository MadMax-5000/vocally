import { NextRequest, NextResponse } from "next/server";

import { getAppOrigin } from "@/lib/app-url";
import { prisma } from "@/lib/db/prisma";
import { logServerError, logServerWarning } from "@/lib/logger";
import { completeRepullConnectSession } from "@/lib/repull/connect";
import { RepullError } from "@/lib/repull/errors";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function deployPath(provider: string | null): string {
  if (provider === "airbnb") return "airbnb";
  return "booking-com";
}

function redirectToDeploy(
  agentId: string,
  provider: string | null,
  result: "connected" | "cancelled" | "expired" | "error",
): NextResponse {
  const url = new URL(
    `/dashboard/agents/${agentId}/deploy/${deployPath(provider)}`,
    getAppOrigin(),
  );
  url.searchParams.set("repull", result);
  return NextResponse.redirect(url);
}

export async function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  const state = params.get("state")?.trim() ?? "";
  const status = params.get("status")?.trim().toLowerCase() ?? "";
  const provider = params.get("provider")?.trim() ?? null;
  const externalAccountId = params.get("externalAccountId")?.trim() ?? null;
  const connectionId =
    params.get("connectionId")?.trim() ?? params.get("accountId")?.trim() ?? null;

  if (!state) {
    return new NextResponse("Missing state", { status: 400 });
  }

  const session = await prisma.repullConnectSession.findUnique({
    where: { state },
    select: { id: true, agentId: true, status: true },
  });
  if (!session) {
    logServerWarning("repull_connect_callback_unknown_state", {});
    return new NextResponse("Unknown or expired connection", { status: 404 });
  }

  if (status !== "connected") {
    const nextStatus =
      status === "expired" ? "expired" : status === "requested" ? "completed" : "cancelled";

    await prisma.repullConnectSession
      .update({
        where: { id: session.id },
        data: {
          status: nextStatus,
          ...(provider ? { provider } : {}),
        },
      })
      .catch(() => undefined);

    return redirectToDeploy(
      session.agentId,
      provider,
      status === "expired" ? "expired" : "cancelled",
    );
  }

  try {
    await completeRepullConnectSession({
      state,
      provider,
      externalAccountId,
      connectionId,
    });
    return redirectToDeploy(session.agentId, provider, "connected");
  } catch (err) {
    logServerError("repull_connect_callback_failed", {
      status: err instanceof RepullError ? err.status ?? 0 : 0,
      code: err instanceof RepullError ? err.code ?? "" : "",
    });
    return redirectToDeploy(session.agentId, provider, "error");
  }
}
