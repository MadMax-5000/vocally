import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { handleFormSubmit } from "@/lib/api/form-submit-handler";
import { authorizeWidgetSession } from "@/lib/api/widget-session-access";

const formSubmitSchema = z.object({
  agentId: z.string().min(1),
  widgetToken: z.string().min(1).optional(),
  sessionId: z.string().min(1),
  formId: z.string().min(1).max(64),
  values: z.record(z.string(), z.string()),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = formSubmitSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "Invalid request", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const { agentId, widgetToken, sessionId, formId, values } = parsed.data;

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

    const result = await handleFormSubmit({
      orgId: access.agent.orgId,
      agentId,
      sessionId,
      formId,
      values,
    });

    if (!result.ok) {
      return NextResponse.json(
        { success: false, error: result.error.message },
        { status: result.error.status },
      );
    }

    return NextResponse.json({ success: true, data: result.data });
  } catch {
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 });
  }
}
