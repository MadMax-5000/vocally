import type { SessionStatus } from "@prisma/client";

import { processMessage } from "@/lib/ai/process-message";
import { bookSlotFromPicker } from "@/lib/booking/slot-booking";
import type { ChatUi } from "@/lib/chat/ui-blocks";
import { prisma } from "@/lib/db/prisma";

export type UiBlockActionPayload = {
  action: "select_time_slot";
  blockId: string;
  date: string;
  time: string;
};

type ChatMessagePayload = {
  id: string;
  role: "USER" | "BOT" | "SYSTEM";
  content: string;
  createdAt: string;
  ui?: ChatUi;
};

type HandleUiBlockSuccess = {
  ok: true;
  data: {
    sessionId: string;
    systemMessage: ChatMessagePayload;
    userMessage: ChatMessagePayload;
    message: ChatMessagePayload;
    sessionStatus?: SessionStatus;
  };
};

type HandleUiBlockFailure = {
  ok: false;
  error: { status: 400 | 404 | 409; message: string };
};

export type HandleUiBlockResult = HandleUiBlockSuccess | HandleUiBlockFailure;

export async function handleUiBlockAction(input: {
  orgId: string;
  agentId: string;
  sessionId: string;
  payload: UiBlockActionPayload;
}): Promise<HandleUiBlockResult> {
  const { orgId, agentId, sessionId, payload } = input;

  const session = await prisma.session.findUnique({
    where: { id: sessionId },
    select: { orgId: true, agentId: true },
  });

  if (!session || session.orgId !== orgId || session.agentId !== agentId) {
    return { ok: false, error: { status: 404, message: "Session not found" } };
  }

  const booked = await bookSlotFromPicker({
    orgId,
    agentId,
    sessionId,
    date: payload.date,
    time: payload.time,
  });

  if (!booked.ok) {
    return {
      ok: false,
      error: { status: booked.retryable ? 409 : 400, message: booked.error },
    };
  }

  const systemMessage = await prisma.message.create({
    data: {
      sessionId,
      role: "SYSTEM",
      content: `Customer picked a time in the picker: ${booked.formatted}.`,
    },
  });

  const summary = `Appointment booked for ${booked.formatted}.`;
  const userMessage = await prisma.message.create({
    data: { sessionId, role: "USER", content: summary },
  });

  const processResult = await processMessage({
    orgId,
    agentId,
    sessionId,
    message: summary,
  });

  const botMessage = await prisma.message.create({
    data: { sessionId, role: "BOT", content: processResult.botContent },
  });

  const sessionRow = await prisma.session.findUnique({
    where: { id: sessionId },
    select: { status: true },
  });

  const ui = processResult.uiRequest ?? undefined;

  return {
    ok: true,
    data: {
      sessionId,
      systemMessage: {
        id: systemMessage.id,
        role: "SYSTEM",
        content: systemMessage.content,
        createdAt: systemMessage.createdAt.toISOString(),
      },
      userMessage: {
        id: userMessage.id,
        role: "USER",
        content: userMessage.content,
        createdAt: userMessage.createdAt.toISOString(),
      },
      message: {
        id: botMessage.id,
        role: "BOT",
        content: botMessage.content,
        createdAt: botMessage.createdAt.toISOString(),
        ...(ui ? { ui } : {}),
      },
      ...(sessionRow?.status ? { sessionStatus: sessionRow.status } : {}),
    },
  };
}
