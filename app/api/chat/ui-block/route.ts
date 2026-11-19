import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { handleUiBlockAction } from "@/lib/api/ui-block-handler";
import { authorizeWidgetSession } from "@/lib/api/widget-session-access";

const uiBlockSchema = z.object({
  agentId: z.string().min(1),
  widgetToken: z.string().min(1).optional(),
  sessionId: z.string().min(1),
  blockId: z.string().min(1).max(80),
  action: z.literal("select_time_slot"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = uiBlockSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid request",
          details: parsed.error.flatten(),
        },
        { status: 400 },
      );
    }

    const { agentId, widgetToken, sessionId, blockId, action, date, time } =
      parsed.data;

    const access = await authorizeWidgetSession({
      req,
      agentId,
      widgetToken,
      sessionId,
    });
    if (!access.ok) {
      return NextResponse.json(
        { success: false, error: access.error },
        { status: access.status },
      );
    }

    const result = await handleUiBlockAction({
      orgId: access.agent.orgId,
      agentId,
      sessionId,
      payload: { action, blockId, date, time },
    });

    if (!result.ok) {
      return NextResponse.json(
        { success: false, error: result.error.message },
        { status: result.error.status },
      );
    }

    return NextResponse.json({ success: true, data: result.data });
  } catch {
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 },
    );
  }
}
