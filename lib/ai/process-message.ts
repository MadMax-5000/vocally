import { prisma } from "@/lib/db/prisma";
import { logServerWarning } from "@/lib/logger";
import { callLLM, streamLLM } from "@/lib/ai/llm";
import type { CallLLMOptions, CallLLMResult, LLMMessage } from "@/lib/ai/llm";
import { retrieveKnowledgeContext } from "@/lib/ai/retrieve-knowledge-context";
import { resolveLlmModelForPlan } from "@/lib/ai/model-registry";
import { isProductAssistantAgent } from "@/lib/ai/product-assistant-agent";
import { chatBotSystemPromptV1 } from "@/lib/ai/prompts/chat-bot-v1";
import { productAssistantSystemPrompt } from "@/lib/ai/prompts/product-assistant";
import { buildDateTimeContextSection } from "@/lib/ai/prompts/datetime-context";
import { voiceBotSystemPromptV1 } from "@/lib/ai/prompts/voice-bot-v1";
import {
  evaluateEscalation,
  applyEscalation,
  createEscalationTicket,
} from "@/lib/ai/escalation-service";
import type { EscalationDecision } from "@/lib/ai/escalation-service";
import {
  resolveEscalationAction,
  resolveCustomerEscalationMessage,
  resolveEscalationTriggers,
} from "@/lib/deploy/escalation-action";
import { getWebChatChannel, parseWebChatConfig } from "@/lib/deploy/web-chat-config";
import { resolveBookAppointmentAction } from "@/lib/deploy/book-appointment-action";
import { resolveRefundAction } from "@/lib/deploy/refund-action";
import { isExternalCalendarActive, loadCalendarConnection } from "@/lib/calendar/service";
import { resolveCollectLeadsAction } from "@/lib/deploy/collect-leads-action";
import {
  isCustomFormConfigured,
  resolveCustomFormAction,
} from "@/lib/deploy/custom-form-action";
import type { ChatUi, ChatTimeSlotPickerUi } from "@/lib/chat/ui-blocks";
import { customFormRequestStore } from "@/lib/ai/tools/handlers/show-custom-form";
import { bookingPickerStore } from "@/lib/ai/tools/handlers/show-booking-picker";
import { getToolDefinitionsForAgent, getToolHandler } from "@/lib/ai/tools/registry";
import { buildGuardrailPromptSection } from "@/lib/agent-security/guardrails";
import { getShopifySessionStore } from "@/lib/shopify/context";
import type { ToolCall, ToolContext } from "@/lib/ai/tools/types";
import { dtmfRequestStore } from "@/lib/ai/tools/handlers";
import type { DtmfRequest } from "@/lib/ai/tools/handlers";
import type { Channel } from "@prisma/client";
import {
  buildVerticalPromptSection,
  resolveVerticalPreset,
} from "@/lib/verticals";

export type ProcessStreamEvent =
  | { type: "status"; phase: "thinking" | "tools"; tools?: string[] }
  | { type: "delta"; text: string };

export type ProcessMessageInput = {
  orgId: string;
  agentId: string;
  sessionId: string;
  message: string;
  channel?: Channel;
  /** Channel-specific context (property, reservation, guest) appended to the system prompt. */
  extraContext?: string;
  onStreamEvent?: (event: ProcessStreamEvent) => void;
};

export type ProcessMessageResult = {
  botContent: string;
  sessionId: string;
  escalation?: EscalationDecision;
  customerFacingMessage?: string;
  ticketId?: string;
  dtmfRequest?: DtmfRequest | null;
  formRequest?: ChatUi | null;
  /** Any interactive UI block produced by this turn (form or time picker). */
  uiRequest?: ChatUi | null;
  /** Time-slot picker block, used by channels that send a native picker (WhatsApp). */
  bookingPickerBlock?: ChatTimeSlotPickerUi | null;
};

const AI_FALLBACK = "I'm sorry, I'm having trouble processing your request right now. Please try again later.";

const TEMPERATURE_MAP: Record<string, number> = {
  STRICT: 0.1,
  BALANCED: 0.7,
  CREATIVE: 1.0,
};

const MAX_TOOL_ITERATIONS = 5;

async function executeOneTool(
  tc: ToolCall,
  ctx: ToolContext,
): Promise<LLMMessage> {
  const handler = getToolHandler(tc.function.name);
  let content: string;

  if (!handler) {
    content = JSON.stringify({ error: `Unknown tool: ${tc.function.name}` });
  } else {
    try {
      const args = JSON.parse(tc.function.arguments);
      content = await handler(args, ctx);
    } catch (err) {
      content = JSON.stringify({
        error: `Tool execution failed: ${err instanceof Error ? err.message : String(err)}`,
      });
    }
  }

  return {
    role: "tool",
    tool_call_id: tc.id,
    name: tc.function.name,
    content,
  };
}

async function executeToolCalls(
  toolCalls: ToolCall[],
  ctx: ToolContext,
): Promise<LLMMessage[]> {
  return Promise.all(toolCalls.map((tc) => executeOneTool(tc, ctx)));
}

async function invokeLlm(
  options: CallLLMOptions,
  onStreamEvent?: (event: ProcessStreamEvent) => void,
): Promise<CallLLMResult> {
  if (!onStreamEvent) {
    return callLLM(options);
  }
  return streamLLM({
    ...options,
    onDelta: (text) => onStreamEvent({ type: "delta", text }),
  });
}

export async function processMessage(input: ProcessMessageInput): Promise<ProcessMessageResult> {
  const { orgId, agentId, sessionId, message } = input;

  const agent = await prisma.agent.findUnique({
    where: { id: agentId },
    include: {
      org: { select: { name: true, plan: true } },
      knowledgeDocs: { select: { knowledgeDocId: true } },
      channels: { select: { channel: true, enabled: true, config: true } },
    },
  });

  if (!agent || agent.orgId !== orgId) {
    throw new Error("Agent not found");
  }

  const attachedDocIds = agent.knowledgeDocs.map((akd) => akd.knowledgeDocId);
  const { onStreamEvent } = input;

  const promptLanguage = "the same language the customer is using";

  const escalationConfig = resolveEscalationAction(agent.channels);
  const webChatRow = getWebChatChannel(agent.channels);
  const webChatParsed = webChatRow ? parseWebChatConfig(webChatRow.config) : {};
  const hasEscalationConfig = webChatParsed.actions?.escalations !== undefined;
  const collectLeadsAction = resolveCollectLeadsAction(agent.channels);
  const bookAppointmentAction = resolveBookAppointmentAction(agent.channels);
  const refundAction = resolveRefundAction(agent.channels);
  const customFormAction = resolveCustomFormAction(agent.channels);
  const customFormActive =
    customFormAction.enabled && isCustomFormConfigured(customFormAction);
  const handoffActive =
    agent.handoffEnabled &&
    (escalationConfig.enabled || (!hasEscalationConfig && agent.handoffEnabled));
  const enabledTriggers = resolveEscalationTriggers(escalationConfig.triggers);

  const [knowledgeContext, history, calendarConnection, sessionRow] =
    await Promise.all([
      retrieveKnowledgeContext(message, orgId, attachedDocIds),
      prisma.message.findMany({
        where: { sessionId },
        orderBy: { createdAt: "asc" },
        take: 20,
      }),
      loadCalendarConnection(agentId, orgId),
      prisma.session.findFirst({
        where: { id: sessionId, orgId },
        select: { channel: true },
      }),
    ]);

  const listAvailableSlots = isExternalCalendarActive(
    bookAppointmentAction,
    calendarConnection,
  );
  const messageChannel = input.channel ?? sessionRow?.channel ?? "CHAT";
  const vertical = resolveVerticalPreset(agent.agentType);
  const verticalPrompt = buildVerticalPromptSection(vertical);

  const shopifySession =
    messageChannel === "SHOPIFY" ? await getShopifySessionStore(sessionId) : null;
  const refundActive = refundAction.enabled && messageChannel !== "VOICE";

  const toolDefinitions = getToolDefinitionsForAgent({
    allowCreateTicket: escalationConfig.allowCreateTicketTool,
    includeCollectLeads: collectLeadsAction.enabled,
    includeCustomForm:
      customFormActive && customFormAction.allowLlmTrigger,
    includeBookingPicker:
      bookAppointmentAction.enabled &&
      messageChannel !== "VOICE" &&
      vertical.bookingKind !== "STAY_REQUEST",
    includeBookAppointment:
      bookAppointmentAction.enabled && vertical.bookingKind !== "STAY_REQUEST",
    includeListAvailableSlots:
      listAvailableSlots && vertical.bookingKind !== "STAY_REQUEST",
    includeReservationRequest: vertical.bookingKind === "STAY_REQUEST",
    includeSecureInput: messageChannel === "VOICE",
    includeShopifyProducts: Boolean(shopifySession?.store.productsEnabled),
    includeShopifyOrders: Boolean(shopifySession?.store.ordersEnabled),
    includeRefund: refundActive,
  });

  let escalationPromptExtra = "";
  if (
    escalationConfig.createTicketOnEscalate &&
    escalationConfig.requireEmailForTicket
  ) {
    escalationPromptExtra =
      "If you escalate or cannot resolve an issue, use create_ticket when you have subject, description, priority, and the customer's email.";
  }

  const guardrailSection = buildGuardrailPromptSection({    stayOnTopic: agent.guardrailStayOnTopic,
    refuseSensitive: agent.guardrailRefuseSensitive,
    escalateWhenUnsure: agent.guardrailEscalateWhenUnsure,
  });

  const refundPromptExtra = refundActive
    ? [
        "Refunds: first confirm the order number and the email used on the order, then collect the reason.",
        "Restate the amount and ask the customer to confirm it explicitly before calling request_refund with confirmed=true.",
        `Allowed reasons: ${refundAction.allowedReasons.length > 0 ? refundAction.allowedReasons.join(", ") : "any reason the customer gives"}.`,
        "Never say a refund was issued unless the tool returns status 'executed'. If it returns 'pending_approval', say the team is reviewing it and never promise a date.",
        "Never ask for card numbers or bank details in chat.",
      ].join(" ")
    : "";

  const instructionsWithEscalation = [
    agent.instructions,
    escalationPromptExtra,
    refundPromptExtra,
    input.extraContext,
    guardrailSection,
  ]
    .filter(Boolean)
    .join("\n\n");

  const dateTimeContext = buildDateTimeContextSection(bookAppointmentAction.timezone);

  const useProductAssistantPrompt =
    input.channel !== "VOICE" && isProductAssistantAgent(agentId);

  const productAssistantExtra = [
    escalationPromptExtra,
    refundPromptExtra,
    input.extraContext,
    guardrailSection,
  ]
    .filter(Boolean)
    .join("\n\n");

  const systemPrompt = useProductAssistantPrompt
    ? productAssistantSystemPrompt({
        language: promptLanguage,
        instructions: productAssistantExtra || undefined,
        knowledgeContext,
        toolDefinitions,
        dateTimeContext,
      })
    : input.channel === "VOICE"
      ? voiceBotSystemPromptV1({
          agentName: agent.name,
          orgName: agent.org.name,
          instructions: instructionsWithEscalation,
          personality: {
            agentType: agent.agentType,
            customRole: agent.customRole,
            tone: agent.tone,
            customTone: agent.customTone,
            description: agent.description,
            websiteUrl: agent.websiteUrl,
          },
          knowledgeContext,
          language: promptLanguage,
          dateTimeContext,
          toolDefinitions,
          collectLeads: collectLeadsAction.enabled ? collectLeadsAction : undefined,
          bookAppointment: bookAppointmentAction.enabled
            ? bookAppointmentAction
            : undefined,
        })
      : chatBotSystemPromptV1({
          agentName: agent.name,
          orgName: agent.org.name,
          instructions: instructionsWithEscalation,
          personality: {
            agentType: agent.agentType,
            customRole: agent.customRole,
            tone: agent.tone,
            customTone: agent.customTone,
            description: agent.description,
            websiteUrl: agent.websiteUrl,
          },
          knowledgeContext,
          language: promptLanguage,
          dateTimeContext,
          toolDefinitions,
          collectLeads: collectLeadsAction.enabled ? collectLeadsAction : undefined,
          customForm: customFormActive ? customFormAction : undefined,
          bookAppointment: bookAppointmentAction.enabled
            ? bookAppointmentAction
            : undefined,
          verticalPrompt,
        });

  const llmMessages: LLMMessage[] = history
    .filter((m) => m.role === "USER" || m.role === "BOT")
    .map((m) => ({
      role: (m.role === "USER" ? "user" : "assistant") as "user" | "assistant",
      content: m.content,
    }));

  const lastMessage = llmMessages[llmMessages.length - 1];
  const userMessageAlreadyInHistory =
    lastMessage?.role === "user" && lastMessage.content === message;
  if (!userMessageAlreadyInHistory) {
    llmMessages.push({ role: "user", content: message });
  }

  const llmModel = resolveLlmModelForPlan(agent.llmModel, agent.org.plan);
  const temperature = TEMPERATURE_MAP[agent.creativity] ?? 0.7;

  let botContent: string;
  let llmFailed = false;
  const toolCtx: ToolContext = {
    orgId,
    sessionId,
    agentId,
    channel: messageChannel,
    collectLeads: collectLeadsAction.enabled ? collectLeadsAction : undefined,
    customForm: customFormActive ? customFormAction : undefined,
    bookAppointment: bookAppointmentAction.enabled
      ? bookAppointmentAction
      : undefined,
    refund: refundActive ? refundAction : undefined,
    calendarConnection,
    ...(shopifySession
      ? {
          shopify: {
            store: shopifySession.store,
            customerId: shopifySession.customerId,
            email: shopifySession.email,
            lastProductHandle: shopifySession.lastProductHandle,
          },
        }
      : {}),
  };

  try {
    onStreamEvent?.({ type: "status", phase: "thinking" });

    const firstResult = await invokeLlm(
      {
        model: llmModel,
        system: systemPrompt,
        messages: llmMessages,
        maxTokens: 1024,
        temperature,
        tools: toolDefinitions,
        tool_choice: "auto",
      },
      onStreamEvent,
    );

    logServerWarning("debug_llm_first_result", {
      hasToolCalls: firstResult.tool_calls !== undefined && firstResult.tool_calls.length > 0,
      toolCallCount: firstResult.tool_calls?.length ?? 0,
      toolNames: firstResult.tool_calls?.map((t) => t.function.name).join(",") ?? "",
      finishReason: firstResult.finishReason ?? "none",
      contentPreview: (firstResult.content ?? "").slice(0, 120),
      model: llmModel,
    });

    const currentMessages: LLMMessage[] = [
      ...llmMessages,
      {
        role: "assistant",
        content: firstResult.content,
        tool_calls: firstResult.tool_calls,
      },
    ];

    let toolCallCount = 0;
    let activeToolCalls = firstResult.tool_calls;

    while (activeToolCalls && activeToolCalls.length > 0 && toolCallCount < MAX_TOOL_ITERATIONS) {
      toolCallCount++;

      onStreamEvent?.({
        type: "status",
        phase: "tools",
        tools: activeToolCalls.map((t) => t.function.name),
      });

      logServerWarning("debug_llm_tool_execution", {
        iteration: toolCallCount,
        toolCount: activeToolCalls.length,
        toolNames: activeToolCalls.map((t) => t.function.name).join(","),
      });

      const toolResults = await executeToolCalls(activeToolCalls, toolCtx);
      currentMessages.push(...toolResults);

      const followUp = await invokeLlm(
        {
          model: llmModel,
          system: systemPrompt,
          messages: currentMessages,
          maxTokens: 1024,
          temperature,
        },
        onStreamEvent,
      );

      currentMessages.push({
        role: "assistant",
        content: followUp.content,
        tool_calls: followUp.tool_calls,
      });

      activeToolCalls = followUp.tool_calls;
    }

    botContent = currentMessages[currentMessages.length - 1]?.content ?? "";
  } catch {
    botContent = AI_FALLBACK;
    llmFailed = true;
  }

  logServerWarning("debug_llm_bot_content", {
    llmFailed,
    charLength: botContent.length,
    contentPreview: botContent.slice(0, 200),
  });

  const previousBotMessages = history
    .filter((m) => m.role === "BOT")
    .map((m) => ({ content: m.content }));

  const escalation = evaluateEscalation({
    userMessage: message,
    botContent,
    llmFailed,
    previousBotMessages,
    handoffEnabled: handoffActive,
    enabledTriggers,
  });

  logServerWarning("debug_llm_escalation", {
    shouldEscalate: escalation.shouldEscalate,
    trigger: escalation.trigger ?? "none",
    reason: escalation.reason ?? "none",
  });

  let ticketId: string | undefined;
  let customerFacingMessage: string | undefined;

  if (escalation.shouldEscalate) {
    await applyEscalation({
      sessionId,
      orgId,
      decision: escalation,
    });

    customerFacingMessage = resolveCustomerEscalationMessage(escalationConfig);

    if (escalationConfig.createTicketOnEscalate) {
      const createdId = await createEscalationTicket({
        orgId,
        sessionId,
        userMessage: message,
        decision: escalation,
        config: escalationConfig,
      });
      if (createdId) ticketId = createdId;
    }
  }

  const dtmfRequest = dtmfRequestStore.get(sessionId) ?? null;
  if (dtmfRequest) dtmfRequestStore.delete(sessionId);

  const formRequest = customFormRequestStore.get(sessionId) ?? null;
  if (formRequest) customFormRequestStore.delete(sessionId);

  const bookingPickerBlock = bookingPickerStore.get(sessionId) ?? null;
  if (bookingPickerBlock) bookingPickerStore.delete(sessionId);

  const uiRequest: ChatUi | null = formRequest ?? bookingPickerBlock;

  return {
    botContent,
    sessionId,
    escalation: escalation.shouldEscalate ? escalation : undefined,
    customerFacingMessage,
    ticketId,
    dtmfRequest,
    formRequest,
    uiRequest,
    bookingPickerBlock,
  };
}
