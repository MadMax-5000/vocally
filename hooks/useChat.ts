"use client";

import {
  useState,
  useEffect,
  useCallback,
  useRef,
  useSyncExternalStore,
} from "react";
import type { ChatFormUi } from "@/lib/chat/form-ui";
import type { ChatTimeSlotPickerUi, ChatUi } from "@/lib/chat/ui-blocks";
import { pullChatSseEvents } from "@/lib/chat/sse";
import type { ChatStreamEvent } from "@/lib/chat/stream-events";
import { getSupabaseBrowser } from "@/lib/supabase/client";

export type ChatSessionStatus =
  | "ACTIVE"
  | "WAITING"
  | "BOT"
  | "HUMAN"
  | "ESCALATED"
  | "CLAIMED"
  | "RESOLVED"
  | "ABANDONED";

export type ChatMessage = {
  id: string;
  role: "USER" | "BOT" | "AGENT" | "SYSTEM";
  content: string;
  createdAt: string;
  ui?: ChatUi;
  streaming?: boolean;
  /** First render of this reply should type itself in. */
  reveal?: boolean;
};

export type ChatDeployment = "widget" | "help";

export type UseChatOptions = {
  agentId: string;
  widgetToken?: string;
  sessionId?: string | null;
  visitorId?: string | null;
  initialMessages?: ChatMessage[];
  initialSuggestedMessages?: string[];
  onAudioReady?: (base64: string) => void;
  deployment?: ChatDeployment;
  context?: string;
  /** Shopify storefront: *.myshopify.com domain. */
  shop?: string;
  /** Shopify storefront: signed context issued by the app proxy. */
  shopCtx?: string;
};

export type LoadConversationInput = {
  sessionId: string;
  messages: ChatMessage[];
  title?: string | null;
};

function getVoiceSupportedSnapshot(): boolean {
  return (
    typeof navigator !== "undefined" &&
    !!navigator.mediaDevices?.getUserMedia
  );
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      resolve(result.split(",")[1]);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

const EMPTY_SUGGESTED_MESSAGES: string[] = [];

export function useChat({
  agentId,
  widgetToken,
  sessionId: initialSessionId,
  visitorId,
  initialMessages,
  initialSuggestedMessages,
  onAudioReady,
  deployment = "widget",
  context,
  shop,
  shopCtx,
}: UseChatOptions) {
  const resolvedInitialSuggested =
    initialSuggestedMessages ?? EMPTY_SUGGESTED_MESSAGES;

  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages ?? []);
  const [sessionId, setSessionId] = useState<string | null>(initialSessionId ?? null);
  const [sessionTitle, setSessionTitle] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  /** Tool names the agent ran for the reply in flight; drives the trace line. */
  const [activityTools, setActivityTools] = useState<string[]>([]);
  const [isProcessingVoice, setIsProcessingVoice] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const initialSuggestedRef = useRef(resolvedInitialSuggested);
  initialSuggestedRef.current = resolvedInitialSuggested;

  const [suggestedMessages, setSuggestedMessages] = useState<string[]>(
    () => resolvedInitialSuggested,
  );
  const [sessionStatus, setSessionStatus] = useState<ChatSessionStatus | null>(
    null,
  );
  const [escalationMessage, setEscalationMessage] = useState<string | null>(
    null,
  );
  /** Ephemeral: not persisted on Message rows; cleared on full page reload. */
  const [activeForm, setActiveForm] = useState<ChatFormUi | null>(null);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  /** UI blocks the visitor already answered; pickers lock once booked. */
  const [answeredBlocks, setAnsweredBlocks] = useState<string[]>([]);
  const [slotError, setSlotError] = useState<{
    blockId: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    setSuggestedMessages(resolvedInitialSuggested);
  }, [resolvedInitialSuggested]);

  const isEscalated =
    sessionStatus === "ESCALATED" ||
    sessionStatus === "CLAIMED" ||
    escalationMessage !== null;

  const sessionIdRef = useRef(sessionId);
  sessionIdRef.current = sessionId;
  const abortRef = useRef<AbortController | null>(null);
  /** Id of the bot bubble currently being typed; its reply finishes in place. */
  const activeBotIdRef = useRef<string | null>(null);
  const botTurnRef = useRef(0);
  /** Server ids already shown, so the realtime echo of our own reply is ignored. */
  const completedBotIds = useRef<Set<string>>(new Set());

  const isVoiceSupported = useSyncExternalStore(
    () => () => {},
    getVoiceSupportedSnapshot,
    () => false,
  );

  useEffect(() => {
    if (!sessionId) return;

    const supabase = getSupabaseBrowser();
    if (!supabase) return;

    const channel = supabase
      .channel(`session:${sessionId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "Message",
          filter: `sessionId=eq.${sessionId}`,
        },
        (payload) => {
          const row = payload.new as Record<string, unknown>;
          const rawCreated =
            row.createdAt ?? row.created_at ?? row["createdAt"];
          const msg: ChatMessage = {
            id: row.id as string,
            role: row.role as ChatMessage["role"],
            content: row.content as string,
            createdAt:
              typeof rawCreated === "string"
                ? rawCreated
                : rawCreated instanceof Date
                  ? rawCreated.toISOString()
                  : new Date().toISOString(),
          };
          setMessages((prev) => {
            if (prev.some((m) => m.id === msg.id)) return prev;
            if (
              msg.role === "BOT" &&
              (prev.some((m) => m.streaming) ||
                completedBotIds.current.has(msg.id))
            ) {
              return prev;
            }
            return [...prev, msg];
          });
        },
      )
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "Session",
          filter: `id=eq.${sessionId}`,
        },
        (payload) => {
          const row = payload.new as Record<string, unknown>;
          const status = row.status;
          if (typeof status === "string") {
            setSessionStatus(status as ChatSessionStatus);
          }
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [sessionId]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const clearMessages = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    sessionIdRef.current = null;
    setAnsweredBlocks([]);
    setSlotError(null);
    setMessages([]);
    setSessionId(null);
    setSessionTitle(null);
    setError(null);
    setSessionStatus(null);
    setEscalationMessage(null);
    setSuggestedMessages(initialSuggestedRef.current);
    setActiveForm(null);
    setFormSubmitted(false);
    setFormSubmitting(false);
    setIsLoading(false);
    setIsStreaming(false);
    setActivityTools([]);
  }, []);

  const loadConversation = useCallback((input: LoadConversationInput) => {
    abortRef.current?.abort();
    abortRef.current = null;
    sessionIdRef.current = input.sessionId;
    setAnsweredBlocks([]);
    setSlotError(null);
    setSessionId(input.sessionId);
    setSessionTitle(input.title ?? null);
    setMessages(input.messages);
    setError(null);
    setSessionStatus(null);
    setEscalationMessage(null);
    setSuggestedMessages(initialSuggestedRef.current);
    setActiveForm(null);
    setFormSubmitted(false);
    setFormSubmitting(false);
    setIsLoading(false);
    setIsStreaming(false);
    setActivityTools([]);
  }, []);

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim() || isLoading || isEscalated) return;

      abortRef.current?.abort();
      const abort = new AbortController();
      abortRef.current = abort;

      setIsLoading(true);
      setIsStreaming(false);
      setActivityTools([]);
      setError(null);

      const trimmed = content.trim();
      const tempId = `temp-${Date.now()}`;
      setMessages((prev) => [
        ...prev,
        {
          id: tempId,
          role: "USER",
          content: trimmed,
          createdAt: new Date().toISOString(),
        },
      ]);

      const applyDone = (event: Extract<ChatStreamEvent, { type: "done" }>) => {
        if (event.sessionStatus) {
          setSessionStatus(event.sessionStatus);
        }
        if (event.escalation?.escalated) {
          setEscalationMessage(event.escalation.message);
          setSessionStatus("ESCALATED");
          setSuggestedMessages([]);
        }
        const formUi = event.ui ?? event.message.ui ?? null;
        if (formUi?.type === "form" && !formSubmitted) {
          setActiveForm(formUi);
        }
        /* The reply is one message from first token to last: keep the bubble the
           deltas created and finish it in place, so the typewriter is never reset. */
        const activeId = activeBotIdRef.current;
        activeBotIdRef.current = null;
        completedBotIds.current.add(event.message.id);
        setMessages((prev) => {
          const idx = activeId ? prev.findIndex((m) => m.id === activeId) : -1;
          if (idx >= 0) {
            const next = [...prev];
            next[idx] = {
              ...next[idx],
              content: event.message.content,
              createdAt: event.message.createdAt,
              streaming: false,
              ...(formUi ? { ui: formUi } : {}),
            };
            return next;
          }
          if (prev.some((m) => m.id === event.message.id)) return prev;
          return [
            ...prev,
            {
              id: event.message.id,
              role: "BOT" as const,
              content: event.message.content,
              createdAt: event.message.createdAt,
              ...(formUi ? { ui: formUi } : {}),
              reveal: true,
            },
          ];
        });
        setIsStreaming(false);
        /* `done` already carries the reply. Suggestions are generated after it,
           so waiting for the stream to close leaves a spinner under the answer. */
        setIsLoading(false);
      };

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            agentId,
            ...(widgetToken ? { widgetToken } : {}),
            ...(visitorId ? { visitorId } : {}),
            sessionId: sessionIdRef.current,
            message: trimmed,
            stream: true,
            ...(deployment === "help" ? { deployment: "help" as const } : {}),
            ...(context ? { context } : {}),
            ...(shop ? { shop } : {}),
            ...(shop && shopCtx ? { shopCtx } : {}),
          }),
          signal: abort.signal,
        });

        const contentType = res.headers.get("content-type") ?? "";
        if (!contentType.includes("text/event-stream")) {
          const json = await res.json();
          if (!json.success) {
            throw new Error(json.error ?? "Failed to send message");
          }

          if (json.data.sessionId && !sessionIdRef.current) {
            setSessionId(json.data.sessionId);
          }
          if (json.data.suggestedMessages !== undefined) {
            setSuggestedMessages(json.data.suggestedMessages);
          }
          if (json.data.sessionStatus) {
            setSessionStatus(json.data.sessionStatus);
          }
          if (typeof json.data.sessionTitle === "string" && json.data.sessionTitle) {
            setSessionTitle(json.data.sessionTitle);
          }
          if (json.data.escalation?.escalated) {
            setEscalationMessage(json.data.escalation.message);
            setSessionStatus("ESCALATED");
            setSuggestedMessages([]);
          }
          const userId = json.data.userMessage.id;
          const botId = json.data.message.id;
          const formUi = json.data.ui ?? json.data.message?.ui ?? null;
          if (formUi?.type === "form" && !formSubmitted) {
            setActiveForm(formUi);
          }
          setMessages((prev) => {
            const withRealUser = prev.map((m) =>
              m.id === tempId
                ? { ...m, id: userId, createdAt: json.data.userMessage.createdAt }
                : m,
            );
            if (withRealUser.some((m) => m.id === botId)) return withRealUser;
            return [
              ...withRealUser,
              {
                id: botId,
                role: "BOT" as const,
                content: json.data.message.content,
                createdAt: json.data.message.createdAt,
                ...(formUi ? { ui: formUi } : {}),
              },
            ];
          });
          return;
        }

        if (!res.body) {
          throw new Error("Failed to send message");
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const pulled = pullChatSseEvents(buffer);
          buffer = pulled.rest;

          for (const event of pulled.events) {
            switch (event.type) {
              case "meta": {
                if (event.sessionId && !sessionIdRef.current) {
                  setSessionId(event.sessionId);
                }
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === tempId
                      ? {
                          ...m,
                          id: event.userMessage.id,
                          createdAt: event.userMessage.createdAt,
                        }
                      : m,
                  ),
                );
                break;
              }
              case "status": {
                setActivityTools(event.tools ?? []);
                if (event.phase === "tools") {
                  setIsStreaming(false);
                  const activeId = activeBotIdRef.current;
                  activeBotIdRef.current = null;
                  if (activeId) {
                    setMessages((prev) => prev.filter((m) => m.id !== activeId));
                  }
                }
                break;
              }
              case "delta": {
                setIsStreaming(true);
                const activeId =
                  activeBotIdRef.current ??
                  `streaming-bot-${++botTurnRef.current}`;
                activeBotIdRef.current = activeId;
                setMessages((prev) => {
                  const idx = prev.findIndex((m) => m.id === activeId);
                  if (idx >= 0) {
                    const next = [...prev];
                    const current = next[idx];
                    next[idx] = {
                      ...current,
                      content: current.content + event.text,
                    };
                    return next;
                  }
                  return [
                    ...prev,
                    {
                      id: activeId,
                      role: "BOT" as const,
                      content: event.text,
                      createdAt: new Date().toISOString(),
                      streaming: true,
                      reveal: true,
                    },
                  ];
                });
                break;
              }
              case "done":
                applyDone(event);
                break;
              case "suggestions":
                setSuggestedMessages(event.suggestedMessages);
                break;
              case "session-title":
                setSessionTitle(event.sessionTitle);
                break;
              case "error":
                throw new Error(event.message);
            }
          }
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        const failedBotId = activeBotIdRef.current;
        activeBotIdRef.current = null;
        setMessages((prev) =>
          prev.filter((m) => m.id !== tempId && m.id !== failedBotId),
        );
        setError(err instanceof Error ? err.message : "Something went wrong");
      } finally {
        /* A newer send replaces abortRef, so only the owning request clears state. */
        if (abortRef.current === abort) {
          abortRef.current = null;
          setIsLoading(false);
          setIsStreaming(false);
          setActivityTools([]);
        }
      }
    },
    [
      agentId,
      widgetToken,
      visitorId,
      isLoading,
      isEscalated,
      deployment,
      formSubmitted,
      context,
    ],
  );

  const submitForm = useCallback(
    async (values: Record<string, string>) => {
      if (!activeForm || formSubmitting || formSubmitted || isEscalated) {
        return;
      }
      if (!sessionIdRef.current) {
        setError("Start a conversation before submitting the form");
        return;
      }

      setFormSubmitting(true);
      setError(null);

      try {
        const res = await fetch("/api/chat/form-submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            agentId,
            ...(widgetToken ? { widgetToken } : {}),
            sessionId: sessionIdRef.current,
            formId: activeForm.formId,
            values,
          }),
        });

        const json = await res.json();
        if (!json.success) {
          throw new Error(json.error ?? "Failed to submit form");
        }

        setActiveForm(null);
        setFormSubmitted(true);

        if (json.data.sessionStatus) {
          setSessionStatus(json.data.sessionStatus);
        }

        setMessages((prev) => {
          let next = [...prev];
          if (json.data.systemMessage) {
            const sys = json.data.systemMessage;
            if (!next.some((m) => m.id === sys.id)) {
              next = [
                ...next,
                {
                  id: sys.id,
                  role: "SYSTEM" as const,
                  content: sys.content,
                  createdAt: sys.createdAt,
                },
              ];
            }
          }
          const user = json.data.userMessage;
          if (!next.some((m) => m.id === user.id)) {
            next = [
              ...next,
              {
                id: user.id,
                role: "USER" as const,
                content: user.content,
                createdAt: user.createdAt,
              },
            ];
          }
          const bot = json.data.message;
          if (!next.some((m) => m.id === bot.id)) {
            next = [
              ...next,
              {
                id: bot.id,
                role: "BOT" as const,
                content: bot.content,
                createdAt: bot.createdAt,
                ...(bot.ui ? { ui: bot.ui } : {}),
              },
            ];
          }
          return next;
        });

        const followUpUi = json.data.message?.ui ?? json.data.ui;
        if (followUpUi?.type === "form") {
          setActiveForm(followUpUi);
          setFormSubmitted(false);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to submit form");
      } finally {
        setFormSubmitting(false);
      }
    },
    [
      activeForm,
      agentId,
      widgetToken,
      formSubmitting,
      formSubmitted,
      isEscalated,
    ],
  );

  /** Visitor declined the contact/lead card. */
  const dismissForm = useCallback(() => {
    setActiveForm(null);
  }, []);

  const submitTimeSlot = useCallback(
    async (
      block: ChatTimeSlotPickerUi,
      date: string,
      time: string,
    ): Promise<boolean> => {
      if (!sessionIdRef.current) {
        setError("Start a conversation before picking a time");
        return false;
      }
      if (answeredBlocks.includes(block.blockId) || isEscalated) return false;

      setSlotError(null);

      try {
        const res = await fetch("/api/chat/ui-block", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            agentId,
            ...(widgetToken ? { widgetToken } : {}),
            sessionId: sessionIdRef.current,
            blockId: block.blockId,
            action: "select_time_slot",
            date,
            time,
          }),
        });

        const json = await res.json();
        if (!json.success) {
          throw new Error(json.error ?? "Could not book that time");
        }

        setAnsweredBlocks((prev) =>
          prev.includes(block.blockId) ? prev : [...prev, block.blockId],
        );
        if (json.data.sessionStatus) {
          setSessionStatus(json.data.sessionStatus);
        }

        setMessages((prev) => {
          let next = [...prev];
          const system = json.data.systemMessage;
          if (system && !next.some((m) => m.id === system.id)) {
            next = [
              ...next,
              {
                id: system.id,
                role: "SYSTEM" as const,
                content: system.content,
                createdAt: system.createdAt,
              },
            ];
          }
          const user = json.data.userMessage;
          if (!next.some((m) => m.id === user.id)) {
            next = [
              ...next,
              {
                id: user.id,
                role: "USER" as const,
                content: user.content,
                createdAt: user.createdAt,
              },
            ];
          }
          const bot = json.data.message;
          if (!next.some((m) => m.id === bot.id)) {
            next = [
              ...next,
              {
                id: bot.id,
                role: "BOT" as const,
                content: bot.content,
                createdAt: bot.createdAt,
                ...(bot.ui ? { ui: bot.ui as ChatUi } : {}),
              },
            ];
          }
          return next;
        });

        const followUpUi = json.data.message?.ui ?? json.data.ui;
        if (followUpUi?.type === "form") {
          setActiveForm(followUpUi);
          setFormSubmitted(false);
        }

        return true;
      } catch (err) {
        setSlotError({
          blockId: block.blockId,
          message:
            err instanceof Error ? err.message : "Could not book that time",
        });
        return false;
      }
    },
    [agentId, widgetToken, answeredBlocks, isEscalated],
  );

  const sendVoiceMessage = useCallback(
    async (audioBlob: Blob) => {
      if (isProcessingVoice) return;

      setIsProcessingVoice(true);
      setError(null);

      const tempId = `voice-temp-${Date.now()}`;
      setMessages((prev) => [
        ...prev,
        {
          id: tempId,
          role: "USER",
          content: "🎤 Recording...",
          createdAt: new Date().toISOString(),
        },
      ]);

      try {
        const base64 = await blobToBase64(audioBlob);
        const format = audioBlob.type || "audio/webm";

        const res = await fetch("/api/voice/process", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            agentId,
            sessionId: sessionIdRef.current,
            audio: base64,
            format,
          }),
        });

        const json = await res.json();
        if (!json.success) {
          throw new Error(json.error ?? "Voice processing failed");
        }

        const d = json.data;

        if (d.sessionId && !sessionIdRef.current) {
          setSessionId(d.sessionId);
        }

        setMessages((prev) => {
          const withoutTemp = prev.filter((m) => m.id !== tempId);
          const updated = [
            ...withoutTemp,
            {
              id: d.messages.user.id,
              role: "USER" as const,
              content: d.transcript,
              createdAt: d.messages.user.createdAt,
            },
            {
              id: d.messages.bot.id,
              role: "BOT" as const,
              content: d.botContent,
              createdAt: d.messages.bot.createdAt,
            },
          ];
          return updated;
        });

        if (d.audioBase64 && onAudioReady) {
          onAudioReady(d.audioBase64);
        }
      } catch (err) {
        setMessages((prev) => prev.filter((m) => m.id !== tempId));
        setError(err instanceof Error ? err.message : "Voice processing failed");
      } finally {
        setIsProcessingVoice(false);
      }
    },
    [agentId, isProcessingVoice, onAudioReady],
  );

  return {
    messages,
    sessionId,
    sessionTitle,
    suggestedMessages,
    sessionStatus,
    escalationMessage,
    isEscalated,
    isLoading,
    isStreaming,
    isProcessingVoice,
    isVoiceSupported,
    error,
    activeForm,
    formSubmitting,
    formSubmitted,
    activityTools,
    sendMessage,
    submitForm,
    dismissForm,
    submitTimeSlot,
    answeredBlocks,
    slotError,
    sendVoiceMessage,
    clearMessages,
    loadConversation,
  };
}
