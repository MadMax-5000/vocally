import type { SessionStatus } from "@prisma/client";

import type { ChatUi } from "@/lib/chat/ui-blocks";

export type ChatStreamUserMessage = {
  id: string;
  role: "USER";
  content: string;
  createdAt: string;
};

export type ChatStreamBotMessage = {
  id: string;
  role: "BOT";
  content: string;
  createdAt: string;
  ui?: ChatUi;
};

export type ChatStreamEscalation = {
  escalated: true;
  trigger: string;
  message: string;
  sessionStatus: "ESCALATED";
  ticketId?: string;
};

export type ChatStreamEvent =
  | {
      type: "meta";
      sessionId: string;
      userMessage: ChatStreamUserMessage;
    }
  | { type: "status"; phase: "thinking" | "tools"; tools?: string[] }
  | { type: "delta"; text: string }
  | {
      type: "done";
      message: ChatStreamBotMessage;
      ui?: ChatUi;
      sessionStatus?: SessionStatus;
      escalation?: ChatStreamEscalation;
    }
  | { type: "suggestions"; suggestedMessages: string[] }
  | { type: "session-title"; sessionTitle: string }
  | { type: "error"; message: string };
