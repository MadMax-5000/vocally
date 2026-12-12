"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";

import { ChatMarkdown } from "@/components/chat/ChatMarkdown";
import { ChatTrace } from "@/components/chat/ChatTrace";
import { StreamingText } from "@/components/chat/StreamingText";
import { AiBotAvatar } from "@/components/chat/ai-bot-avatar/AiBotAvatar";
import { AppIcon } from "@/components/ui/app-icon";
import { useChat } from "@/hooks/useChat";
import type { ChatFormUi } from "@/lib/chat/form-ui";
import {
  isChatFormUi,
  isTimeSlotPickerUi,
  type ChatTimeSlotPickerUi,
} from "@/lib/chat/ui-blocks";
import {
  ArrowLeftIcon,
  ArrowUpIcon,
  AttachmentIcon,
  CheckIcon,
  Mic,
  MoreHorizontal,
  PhoneCall,
  Smile,
  TickDoubleIcon,
  VideoIcon,
} from "@/lib/icons/app-icons";
import { cn } from "@/lib/utils";

import { WhatsAppFormSheet, WhatsAppTimeSheet } from "./WhatsAppFlowSheet";

type SheetState =
  | { kind: "picker"; block: ChatTimeSlotPickerUi }
  | { kind: "form"; formId: string }
  | null;

/** ChatMarkdown's "glass" variant reads these vars, so we retune them to WhatsApp dark. */
const DARK_MARKDOWN_VARS = {
  "--glass-text": "#E9EDEF",
  "--glass-text-soft": "#8696A0",
  "--glass-hairline": "rgba(255,255,255,0.10)",
  "--glass-fill": "rgba(255,255,255,0.06)",
  "--glass-fill-strong": "rgba(255,255,255,0.12)",
} as React.CSSProperties;

function formatClock(iso: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

function Bubble({
  side,
  time,
  actions,
  children,
}: {
  side: "in" | "out";
  time: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("flex", side === "in" ? "justify-start" : "justify-end")}>
      <div
        className={cn(
          "max-w-[85%] overflow-hidden rounded-lg text-[14px] leading-[1.35] shadow-[0_1px_0.5px_rgba(0,0,0,0.13)]",
          side === "in"
            ? "rounded-tl-none bg-[#202C33] text-[#E9EDEF]"
            : "rounded-tr-none bg-[#005C4B] text-[#E9EDEF]",
        )}
      >
        <div dir="auto" className={cn("px-2.5 pt-1.5", !time && "pb-1.5")}>
          {children}
        </div>
        {time ? (
          <div className="flex items-center justify-end gap-1 px-2.5 pb-1 text-[11px] leading-none text-[#8696A0]">
            <span>{time}</span>
            {side === "out" ? (
              <AppIcon icon={TickDoubleIcon} size={16} className="text-[#53BDEB]" strokeWidth={2} />
            ) : null}
          </div>
        ) : null}
        {actions ? <div className="border-t border-white/10">{actions}</div> : null}
      </div>
    </div>
  );
}

function SheetAction({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="block w-full px-3 py-2 text-center text-[14px] font-medium text-[#00A884] hover:bg-white/[0.03]"
    >
      {label}
    </button>
  );
}

function SystemChip({ children, tone = "muted" }: { children: React.ReactNode; tone?: "muted" | "error" }) {
  return (
    <p
      className={cn(
        "mx-auto w-fit max-w-[85%] rounded-md px-2.5 py-1 text-center text-[12px] leading-snug shadow-sm",
        tone === "error" ? "bg-[#2C1B1E] text-[#F15C6D]" : "bg-[#182229] text-[#8696A0]",
      )}
    >
      {children}
    </p>
  );
}

function StatusBar({ time }: { time: string }) {
  return (
    <div className="flex shrink-0 items-center justify-between bg-[#202C33] px-4 pb-1 pt-2 text-[#E9EDEF]">
      <span className="text-[12px] font-medium tracking-tight">{time}</span>
      <div className="flex items-center gap-1.5">
        <svg viewBox="0 0 16 11" className="h-2.5 w-4 fill-current" aria-hidden>
          <rect x="11" y="1" width="2.5" height="9" rx="1" />
          <rect x="7.5" y="3.5" width="2.5" height="6.5" rx="1" />
          <rect x="4" y="6" width="2.5" height="4" rx="1" />
          <rect x="0.5" y="8" width="2.5" height="2" rx="1" />
        </svg>
        <svg viewBox="0 0 16 12" className="h-3 w-4 fill-current" aria-hidden>
          <path d="M8 11.2 6.1 9.1a2.9 2.9 0 0 1 3.8 0L8 11.2Zm0-4.1c-1.3 0-2.5.5-3.4 1.3L3.2 7.3A6.8 6.8 0 0 1 8 5.4c1.8 0 3.5.7 4.8 1.9l-1.4 1.1A5 5 0 0 0 8 7.1Zm0-4.3c-2.2 0-4.3.8-5.8 2.2L.8 3.9A10.4 10.4 0 0 1 8 1c2.7 0 5.3 1 7.2 2.9l-1.4 1.1A8.6 8.6 0 0 0 8 2.8Z" />
        </svg>
        <svg viewBox="0 0 26 12" className="h-3 w-6" aria-hidden>
          <rect x="0.5" y="0.5" width="22" height="11" rx="3" fill="none" stroke="currentColor" />
          <rect x="2" y="2" width="17" height="8" rx="2" fill="currentColor" />
          <rect x="23.5" y="4" width="2" height="4" rx="1" fill="currentColor" />
        </svg>
      </div>
    </div>
  );
}

const WALLPAPER =
  "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")";

type WhatsAppChatMockProps = {
  agentId: string;
  businessName: string;
  welcomeMessage: string;
  initialSuggestedMessages?: string[];
};

/**
 * The live WhatsApp conversation shown in the deploy preview: real AI replies
 * through the same /api/chat pipeline as the web widget.
 */
export function WhatsAppChatMock({
  agentId,
  businessName,
  welcomeMessage,
  initialSuggestedMessages,
}: WhatsAppChatMockProps) {
  const t = useTranslations("dashboard.deploy.messaging.whatsapp.preview");
  const locale = useLocale();
  const [draft, setDraft] = useState("");
  const [sheet, setSheet] = useState<SheetState>(null);
  const [clock, setClock] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setClock(
      new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit" }).format(
        new Date(),
      ),
    );
  }, [locale]);

  const {
    messages,
    suggestedMessages,
    isLoading,
    isStreaming,
    isEscalated,
    escalationMessage,
    error,
    activeForm,
    formSubmitting,
    activityTools,
    answeredBlocks,
    slotError,
    submitTimeSlot,
    sendMessage,
    submitForm,
  } = useChat({ agentId, initialSuggestedMessages });

  const lastMessage = messages[messages.length - 1];
  const lastContent = lastMessage?.content ?? "";

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages.length, lastContent, isLoading]);

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isLoading || isEscalated) return;
    setDraft("");
    void sendMessage(trimmed);
  }

  const showSuggestions = !isLoading && !isEscalated && suggestedMessages.length > 0;
  const welcomeSuggestions = messages.length === 0 && showSuggestions ? suggestedMessages.slice(0, 3) : [];
  const lastBotId = [...messages].reverse().find((m) => m.role === "BOT")?.id;
  const initials = businessName.trim().slice(0, 1).toUpperCase() || "A";

  const form = activeForm;
  const formOpen = sheet?.kind === "form" && form && sheet.formId === form.formId ? form : null;

  // Close the sheet once the form is submitted (activeForm clears on success).
  useEffect(() => {
    if (sheet?.kind === "form" && !activeForm) setSheet(null);
  }, [activeForm, sheet]);

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-[#0B141A]">
      <StatusBar time={clock} />

      <div className="flex shrink-0 items-center gap-2 bg-[#202C33] px-2 py-2 text-[#E9EDEF]">
        <AppIcon icon={ArrowLeftIcon} size={20} className="shrink-0" />
        <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#3B4A54] text-[13px] font-medium">
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <p className="flex min-w-0 items-center gap-1">
            <span className="truncate text-[15px] font-medium">{businessName}</span>
            <span className="flex size-3.5 shrink-0 items-center justify-center rounded-full bg-[#00A884]">
              <AppIcon icon={CheckIcon} size={9} className="text-[#0B141A]" strokeWidth={3} />
            </span>
          </p>
          <p className="truncate text-[12px] text-[#8696A0]">
            {isLoading ? t("typing") : t("online")}
          </p>
        </div>
        <AppIcon icon={VideoIcon} size={20} className="shrink-0" />
        <AppIcon icon={PhoneCall} size={18} className="shrink-0" />
        <AppIcon icon={MoreHorizontal} size={18} className="shrink-0" />
      </div>

      <div
        ref={scrollRef}
        className="min-h-0 flex-1 space-y-1.5 overflow-y-auto px-3 py-3 [scrollbar-width:thin]"
        style={{ backgroundColor: "#0B141A", backgroundImage: WALLPAPER }}
      >
        <p className="mx-auto mb-1 w-fit rounded-lg bg-[#182229] px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-[#8696A0] shadow-sm">
          {t("today")}
        </p>

        <Bubble
          side="in"
          time={clock}
          actions={
            welcomeSuggestions.length > 0 ? (
              <>
                {welcomeSuggestions.map((suggestion, index) => (
                  <div key={suggestion} className={index > 0 ? "border-t border-white/10" : undefined}>
                    <SheetAction label={suggestion} onClick={() => send(suggestion)} />
                  </div>
                ))}
              </>
            ) : undefined
          }
        >
          <div style={DARK_MARKDOWN_VARS}>
            <ChatMarkdown content={welcomeMessage} variant="glass" />
          </div>
        </Bubble>

        {messages.map((message) => {
          if (message.role === "SYSTEM") {
            return <SystemChip key={message.id}>{message.content}</SystemChip>;
          }

          const side = message.role === "USER" ? "out" : "in";
          const picker = isTimeSlotPickerUi(message.ui) ? message.ui : null;
          const messageForm = isChatFormUi(message.ui) ? (message.ui as ChatFormUi) : null;
          const pickerAnswered = picker ? answeredBlocks.includes(picker.blockId) : false;
          const showFormAction = Boolean(
            messageForm && activeForm?.formId === messageForm.formId,
          );
          const suggestions =
            showSuggestions && message.id === lastBotId && !picker ? suggestedMessages.slice(0, 3) : [];

          const actions =
            picker || showFormAction || suggestions.length > 0 ? (
              <>
                {picker && !pickerAnswered ? (
                  <SheetAction
                    label={t("chooseTime")}
                    onClick={() => setSheet({ kind: "picker", block: picker })}
                  />
                ) : null}
                {messageForm && showFormAction ? (
                  <SheetAction
                    label={t("fillDetails")}
                    onClick={() => setSheet({ kind: "form", formId: messageForm.formId })}
                  />
                ) : null}
                {suggestions.map((suggestion, index) => (
                  <div
                    key={suggestion}
                    className={index > 0 || picker || showFormAction ? "border-t border-white/10" : undefined}
                  >
                    <SheetAction label={suggestion} onClick={() => send(suggestion)} />
                  </div>
                ))}
              </>
            ) : undefined;

          return (
            <Bubble
              key={message.id}
              side={side}
              time={formatClock(message.createdAt, locale)}
              actions={actions}
            >
              <div style={DARK_MARKDOWN_VARS}>
                {message.streaming || message.reveal ? (
                  <StreamingText
                    id={message.id}
                    text={message.content}
                    variant="glass"
                  />
                ) : (
                  <ChatMarkdown content={message.content} variant="glass" />
                )}
              </div>
            </Bubble>
          );
        })}

        {isLoading && !isStreaming ? (
          <div className="flex justify-start">
            <Bubble side="in" time="">
              <div className="flex items-center gap-2">
                <AiBotAvatar
                  size={30}
                  colors={["#FF8A6B", "#FF5A36"]}
                  shape="pebble"
                  activity="listening"
                  label={businessName}
                />
                <ChatTrace
                  label={t("thinking")}
                  tools={activityTools}
                  tone="dark"
                />
              </div>
            </Bubble>
          </div>
        ) : null}

        {escalationMessage ? <SystemChip>{escalationMessage}</SystemChip> : null}
        {error ? <SystemChip tone="error">{error}</SystemChip> : null}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(draft);
        }}
        className="flex shrink-0 items-center gap-2 bg-[#0B141A] px-2 py-2"
      >
        <div className="flex min-h-10 flex-1 items-center gap-2 rounded-[22px] bg-[#2A3942] px-3">
          <AppIcon icon={Smile} size={22} className="shrink-0 text-[#8696A0]" />
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={t("messagePlaceholder")}
            aria-label={t("messagePlaceholder")}
            dir="auto"
            className="min-w-0 flex-1 bg-transparent py-2 text-[15px] text-[#E9EDEF] placeholder:text-[#8696A0] focus:outline-none"
          />
          <AppIcon icon={AttachmentIcon} size={20} className="shrink-0 text-[#8696A0]" />
        </div>
        <button
          type="submit"
          disabled={isEscalated}
          aria-label={t("send")}
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#00A884] text-[#0B141A] disabled:opacity-60"
        >
          {draft.trim() ? (
            <AppIcon icon={ArrowUpIcon} size={20} strokeWidth={2.4} />
          ) : (
            <AppIcon icon={Mic} size={20} strokeWidth={2} />
          )}
        </button>
      </form>

      {sheet?.kind === "picker" ? (
        <WhatsAppTimeSheet
          block={sheet.block}
          title={t("pickTimeTitle")}
          closeLabel={t("close")}
          bookingLabel={t("booking")}
          confirmLabel={t("confirmBooking")}
          error={slotError?.blockId === sheet.block.blockId ? slotError.message : null}
          onSubmit={(date, time) => submitTimeSlot(sheet.block, date, time)}
          onClose={() => setSheet(null)}
        />
      ) : null}

      {formOpen ? (
        <WhatsAppFormSheet
          form={formOpen}
          closeLabel={t("close")}
          submitting={formSubmitting}
          error={error}
          labels={{
            required: t("fieldRequired"),
            invalidEmail: t("invalidEmail"),
            invalidPhone: t("invalidPhone"),
          }}
          onSubmit={(values) => submitForm(values)}
          onClose={() => setSheet(null)}
        />
      ) : null}
    </div>
  );
}
