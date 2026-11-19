"use client";
import { AppIcon } from "@/components/ui/app-icon"
import { Inbox, SearchIcon, SlidersHorizontal } from "@/lib/icons/app-icons"

import * as React from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import type { InboxSession } from "@/lib/actions/sessions";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { getSupabaseBrowser } from "@/lib/supabase/client";
import { ConversationDetailSheet } from "./ConversationDetailSheet";

/* ------------------------------------------------------------------
   Constants & helpers
   ------------------------------------------------------------------ */

const CHANNEL_META: Record<string, { src: string; labelKey: string }> = {
  VOICE: { src: "/svg/call.svg", labelKey: "channels.voice" },
  CHAT: { src: "/svg/chat.svg", labelKey: "channels.chat" },
  SMS: { src: "/svg/send.svg", labelKey: "channels.sms" },
  WHATSAPP: { src: "/svg/whatsapp-icon.svg", labelKey: "channels.whatsApp" },
  EMAIL: { src: "/svg/gmail.svg", labelKey: "channels.email" },
  SHOPIFY: { src: "/svg/shopify.svg", labelKey: "channels.shopify" },
};

const CHANNELS = ["VOICE", "CHAT", "SMS", "WHATSAPP", "EMAIL", "SHOPIFY"] as const;

const USER_NONE = "__USER_NONE__";
const AGENT_AI = "__AGENT_AI__";

const STATUS_CFG: Record<string, { labelKey: string; pill: string }> = {
  ACTIVE: { labelKey: "statuses.active", pill: "bg-emerald-50 text-emerald-700 ring-emerald-100" },
  WAITING: { labelKey: "statuses.waiting", pill: "bg-amber-50 text-amber-800 ring-amber-100" },
  BOT: { labelKey: "statuses.bot", pill: "bg-slate-50 text-slate-700 ring-slate-200" },
  HUMAN: { labelKey: "statuses.human", pill: "bg-violet-50 text-violet-700 ring-violet-100" },
  ESCALATED: { labelKey: "statuses.escalated", pill: "bg-red-50 text-red-700 ring-red-300" },
  CLAIMED: { labelKey: "statuses.claimed", pill: "bg-blue-50 text-blue-700 ring-blue-300" },
  RESOLVED: { labelKey: "statuses.resolved", pill: "bg-slate-50 text-slate-700 ring-slate-200" },
  ABANDONED: { labelKey: "statuses.abandoned", pill: "bg-rose-50 text-rose-700 ring-rose-100" },
};

const AVATAR_PALETTE = [
  "bg-violet-100 text-violet-700",
  "bg-sky-100 text-sky-700",
  "bg-amber-100 text-amber-700",
  "bg-emerald-100 text-emerald-700",
  "bg-rose-100 text-rose-700",
  "bg-indigo-100 text-indigo-700",
  "bg-teal-100 text-teal-700",
  "bg-fuchsia-100 text-fuchsia-700",
];

function hashColor(id: string): string {
  let h = 0;
  for (let i = 0; i < id.length; i++)
    h = id.charCodeAt(i) + ((h << 5) - h);
  return AVATAR_PALETTE[Math.abs(h) % AVATAR_PALETTE.length];
}

function agentInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  return parts.length >= 2
    ? (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
    : name.slice(0, 2).toUpperCase();
}

function parseLocalYMD(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function formatSessionDate(date: Date, locale: string): string {
  return date.toLocaleString(locale, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function formatDurationDisplay(seconds: number | null): string {
  if (seconds == null) return "—";
  if (seconds < 60) return `${seconds}s`;
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function ChannelIcon({
  channel,
  className,
}: {
  channel: string;
  className?: string;
}) {
  const t = useTranslations("dashboard.inbox");
  const meta = CHANNEL_META[channel];
  if (!meta) return null;
  return (
    <Image
      src={meta.src}
      alt={t(meta.labelKey)}
      title={t(meta.labelKey)}
      width={16}
      height={16}
      className={cn("shrink-0", className)}
    />
  );
}

const CHIP_TRIGGER =
  "h-6 shrink-0 rounded-md border border-hairline bg-surface-card px-2 text-xs font-medium shadow-none transition-colors";

/* ------------------------------------------------------------------
   Filter chips
   ------------------------------------------------------------------ */

function CompactDropdown({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: string | null; label: string }[];
  value: string | null;
  onChange: (value: string | null) => void;
}) {
  const activeOption =
    value !== null ? options.find((o) => o.value === value) : null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className={cn(
            CHIP_TRIGGER,
            activeOption
              ? "text-ink hover:bg-canvas-soft"
              : "text-muted hover:bg-canvas-soft hover:text-body",
          )}
        >
          {activeOption ? (
            activeOption.label
          ) : (
            <span className="flex items-center gap-1">
              <span className="text-muted-soft">+</span>
              {label}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="min-w-[10rem] rounded-xl border-hairline bg-surface-card"
      >
        {options.map((opt) => (
          <DropdownMenuItem
            key={String(opt.value)}
            onClick={() => onChange(opt.value)}
            className={cn(
              "text-body-sm",
              value === opt.value && "bg-surface-strong font-medium",
            )}
          >
            {opt.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function DateFilterChip({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string | null;
  onChange: (v: string | null) => void;
}) {
  const t = useTranslations("dashboard.inbox");
  const [open, setOpen] = React.useState(false);
  const active = value !== null;

  const date = value ? parseLocalYMD(value) : undefined;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className={cn(
            CHIP_TRIGGER,
            active
              ? "text-ink hover:bg-canvas-soft"
              : "text-muted hover:bg-canvas-soft hover:text-body",
          )}
        >
          {active && date ? (
            format(date, "MMM d, yyyy")
          ) : (
            <span className="flex items-center gap-1">
              <span className="text-muted-soft">+</span>
              {label}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-auto rounded-xl border-hairline bg-surface-card p-0"
      >
        <Calendar
          mode="single"
          selected={date}
          onSelect={(d) => {
            if (d) {
              const y = d.getFullYear();
              const m = String(d.getMonth() + 1).padStart(2, "0");
              const day = String(d.getDate()).padStart(2, "0");
              onChange(`${y}-${m}-${day}`);
              setOpen(false);
            }
          }}
        />
        {active && (
          <div className="border-t border-hairline p-2">
            <button
              type="button"
              onClick={() => {
                onChange(null);
                setOpen(false);
              }}
              className="w-full rounded-md px-2 py-1 text-left text-body-sm text-muted hover:bg-surface-strong"
            >
              {t("clear")}
            </button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}

function DisabledFilterChip({ label }: { label: string }) {
  const t = useTranslations("dashboard.inbox");
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className="inline-flex">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled
            className={cn(
              CHIP_TRIGGER,
              "cursor-not-allowed rounded-md opacity-50 text-muted",
            )}
          >
            <span className="flex items-center gap-1">
              <span className="text-muted-soft">+</span>
              {label}
            </span>
          </Button>
        </span>
      </TooltipTrigger>
      <TooltipContent side="bottom">{t("notAvailableYet")}</TooltipContent>
    </Tooltip>
  );
}

function uniqSorted(values: string[]): string[] {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b));
}

/* ------------------------------------------------------------------
   InboxClient
   ------------------------------------------------------------------ */

export function InboxClient({ sessions: initialSessions }: { sessions: InboxSession[] }) {
  const t = useTranslations("dashboard.inbox");
  const locale = useLocale();
  const [liveSessions, setLiveSessions] = React.useState(initialSessions);
  const searchInputRef = React.useRef<HTMLInputElement>(null);

  // Sync initial sessions when prop changes (navigation)
  React.useEffect(() => {
    setLiveSessions(initialSessions);
  }, [initialSessions]);

  // Realtime subscriptions for live inbox updates
  const debounceRef = React.useRef<ReturnType<typeof setTimeout>>();

  React.useEffect(() => {
    const supabase = getSupabaseBrowser();
    if (!supabase) return;

    function scheduleRefetch() {
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(async () => {
        const { getInboxSessions } = await import("@/lib/actions/sessions");
        const res = await getInboxSessions();
        if (res.success) setLiveSessions(res.data);
      }, 2000);
    }

    const channel = supabase
      .channel("inbox-live")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "Session" },
        () => { scheduleRefetch(); },
      )
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "Message" },
        () => { scheduleRefetch(); },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  const [search, setSearch] = React.useState("");
  const [dateAfter, setDateAfter] = React.useState<string | null>(null);
  const [dateBefore, setDateBefore] = React.useState<string | null>(null);
  const [channelFilter, setChannelFilter] = React.useState<string | null>(
    null,
  );
  const [statusFilter, setStatusFilter] = React.useState<string | null>(null);
  const [languageFilter, setLanguageFilter] = React.useState<string | null>(
    null,
  );
  const [userFilter, setUserFilter] = React.useState<string | null>(null);
  const [agentFilter, setAgentFilter] = React.useState<string | null>(null);
  const [durationFilter, setDurationFilter] = React.useState<string | null>(
    null,
  );
  const [ratingFilter, setRatingFilter] = React.useState<string | null>(null);
  const [criteriaFilter, setCriteriaFilter] = React.useState<string | null>(
    null,
  );
  const [dataFilter, setDataFilter] = React.useState<string | null>(null);

  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [sheetSessionId, setSheetSessionId] = React.useState<string | null>(
    null,
  );

  const isMac =
    typeof navigator !== "undefined" && /Mac/i.test(navigator.userAgent);

  React.useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  function clearAllFilters() {
    setSearch("");
    setDateAfter(null);
    setDateBefore(null);
    setChannelFilter(null);
    setStatusFilter(null);
    setLanguageFilter(null);
    setUserFilter(null);
    setAgentFilter(null);
    setDurationFilter(null);
    setRatingFilter(null);
    setCriteriaFilter(null);
    setDataFilter(null);
  }

  const filteredSessions = React.useMemo(() => {
    let list = liveSessions.filter((s) => s.agentName);

    if (dateAfter) {
      const start = parseLocalYMD(dateAfter);
      start.setHours(0, 0, 0, 0);
      list = list.filter((s) => s.createdAt >= start);
    }
    if (dateBefore) {
      const end = parseLocalYMD(dateBefore);
      end.setHours(23, 59, 59, 999);
      list = list.filter((s) => s.createdAt <= end);
    }
    if (channelFilter) {
      list = list.filter((s) => s.channel === channelFilter);
    }
    if (statusFilter) {
      list = list.filter((s) => s.status === statusFilter);
    }
    if (languageFilter) {
      list = list.filter((s) => s.language === languageFilter);
    }
    if (userFilter === USER_NONE) {
      list = list.filter((s) => !s.customerId);
    } else if (userFilter) {
      list = list.filter((s) => s.customerId === userFilter);
    }
    if (agentFilter === AGENT_AI) {
      list = list.filter((s) => !s.agentName);
    } else if (agentFilter) {
      list = list.filter((s) => s.agentName === agentFilter);
    }
    if (durationFilter === "lt1") {
      list = list.filter(
        (s) => s.duration != null && s.duration > 0 && s.duration < 60,
      );
    } else if (durationFilter === "1_10") {
      list = list.filter(
        (s) => s.duration != null && s.duration >= 60 && s.duration <= 600,
      );
    } else if (durationFilter === "gt10") {
      list = list.filter((s) => s.duration != null && s.duration > 600);
    } else if (durationFilter === "none") {
      list = list.filter((s) => s.duration == null);
    }
    if (ratingFilter === "high") {
      list = list.filter((s) => s.qaScore != null && s.qaScore >= 80);
    } else if (ratingFilter === "mid") {
      list = list.filter(
        (s) => s.qaScore != null && s.qaScore >= 50 && s.qaScore < 80,
      );
    } else if (ratingFilter === "low") {
      list = list.filter((s) => s.qaScore != null && s.qaScore < 50);
    } else if (ratingFilter === "norating") {
      list = list.filter((s) => s.qaScore == null);
    }
    if (criteriaFilter === "ai") {
      list = list.filter((s) => s.resolvedByAI === true);
    } else if (criteriaFilter === "not_ai") {
      list = list.filter((s) => s.resolvedByAI === false);
    }
    if (dataFilter === "has") {
      list = list.filter(
        (s) => s.recordingUrl != null && s.recordingUrl.length > 0,
      );
    } else if (dataFilter === "no") {
      list = list.filter((s) => !s.recordingUrl);
    }

    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (s) =>
          (s.customerId ?? "").toLowerCase().includes(q) ||
          (s.summary ?? "").toLowerCase().includes(q) ||
          (s.lastMessage?.content ?? "").toLowerCase().includes(q) ||
          (s.agentName ?? "").toLowerCase().includes(q),
      );
    }

    list.sort((a, b) => {
      const priority: Record<string, number> = {
        ESCALATED: 0,
        CLAIMED: 1,
      };
      const pa = priority[a.status] ?? 2;
      const pb = priority[b.status] ?? 2;
      if (pa !== pb) return pa - pb;
      return b.createdAt.getTime() - a.createdAt.getTime();
    });

    return list;
  }, [
    liveSessions,
    dateAfter,
    dateBefore,
    channelFilter,
    statusFilter,
    languageFilter,
    userFilter,
    agentFilter,
    durationFilter,
    ratingFilter,
    criteriaFilter,
    dataFilter,
    search,
  ]);

  function handleRowClick(sessionId: string) {
    setSheetSessionId(sessionId);
    setSheetOpen(true);
  }

  const channelOptions = React.useMemo(
    () => [
      { value: null, label: t("allChannels") },
      ...CHANNELS.map((ch) => ({
        value: ch,
        label: CHANNEL_META[ch] ? t(CHANNEL_META[ch].labelKey) : ch,
      })),
    ],
    [t],
  );

  const statusOptions = React.useMemo(
    () => [
      { value: null, label: t("allStatuses") },
      ...Object.entries(STATUS_CFG).map(([key, cfg]) => ({
        value: key,
        label: t(cfg.labelKey),
      })),
    ],
    [t],
  );

  const languageOptions = React.useMemo(() => {
    const langs = uniqSorted(liveSessions.map((s) => s.language).filter(Boolean));
    return [
      { value: null, label: t("allLanguages") },
      ...langs.map((lang) => ({ value: lang, label: lang })),
    ];
  }, [liveSessions, t]);

  const userOptions = React.useMemo(() => {
    const ids = uniqSorted(
      liveSessions
        .map((s) => s.customerId)
        .filter((id): id is string => id != null && id.length > 0),
    );
    return [
      { value: null, label: t("allUsers") },
      { value: USER_NONE, label: t("unidentified") },
      ...ids.map((id) => ({ value: id, label: id })),
    ];
  }, [liveSessions, t]);

  const agentOptions = React.useMemo(() => {
    const names = uniqSorted(
      liveSessions
        .map((s) => s.agentName)
        .filter((n): n is string => n != null && n.length > 0),
    );
    return [
      { value: null, label: t("allAgents") },
      { value: AGENT_AI, label: t("unassigned") },
      ...names.map((n) => ({ value: n, label: n })),
    ];
  }, [liveSessions, t]);

  const durationOptions = React.useMemo(
    () => [
      { value: null, label: t("anyDuration") },
      { value: "lt1", label: t("underOneMinute") },
      { value: "1_10", label: t("oneToTenMinutes") },
      { value: "gt10", label: t("overTenMinutes") },
      { value: "none", label: t("noDuration") },
    ],
    [t],
  );

  const ratingOptions = React.useMemo(
    () => [
      { value: null, label: t("anyRating") },
      { value: "high", label: "80+" },
      { value: "mid", label: "50–79" },
      { value: "low", label: t("underFifty") },
      { value: "norating", label: t("noRating") },
    ],
    [t],
  );

  const criteriaOptions = React.useMemo(
    () => [
      { value: null, label: t("allOutcomes") },
      { value: "ai", label: t("resolvedByAi") },
      { value: "not_ai", label: t("notResolvedByAi") },
    ],
    [t],
  );

  const dataOptions = React.useMemo(
    () => [
      { value: null, label: t("all") },
      { value: "has", label: t("hasRecording") },
      { value: "no", label: t("noRecording") },
    ],
    [t],
  );

  const pageHeader = (
    <div className="shrink-0">
      <h1 className="text-display-sm font-display tracking-tight text-ink">
        {t("conversationHistory")}
      </h1>
    </div>
  );

  /* ── Empty state (no sessions at all) ──────────────────── */
  if (liveSessions.length === 0) {
    return (
      <TooltipProvider delayDuration={300}>
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6">
          {pageHeader}
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-hairline bg-surface-card">
              <AppIcon icon={Inbox} className="h-6 w-6 text-ink" strokeWidth={1.5} />
            </div>
            <h2 className="text-title-sm font-medium text-ink">
              {t("noConversationsYet")}
            </h2>
            <p className="mt-1 max-w-sm text-body-sm text-muted">
              {t("conversationHistoryEmpty")}
            </p>
          </div>
        </div>
      </TooltipProvider>
    );
  }

  return (
    <TooltipProvider delayDuration={300}>
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6">
        {pageHeader}

        {/* Search */}
        <div className="relative">
          <AppIcon
            icon={SearchIcon}
            size={14}
            className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted"
            aria-hidden
          />
          <Input
            ref={searchInputRef}
            placeholder={t("searchConversations")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-9 w-full rounded-lg border-hairline pl-8 pr-16 text-sm text-ink placeholder:text-muted-soft focus-visible:border-hairline-strong focus-visible:ring-1 focus-visible:ring-hairline-strong/10"
          />
          <div className="pointer-events-none absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-0.5">
            <kbd className="rounded border border-hairline bg-surface-strong px-1.5 py-0.5 text-[11px] leading-none text-muted">
              ⌘K
            </kbd>
          </div>
        </div>

        {/* Filter strip */}
        <div className="flex items-center gap-1.5">
          <div className="flex min-w-0 flex-1 flex-nowrap items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:thin]">
            <DateFilterChip
              label={t("dateAfter")}
              value={dateAfter}
              onChange={setDateAfter}
            />
            <DateFilterChip
              label={t("dateBefore")}
              value={dateBefore}
              onChange={setDateBefore}
            />
            <CompactDropdown
              label={t("callStatus")}
              options={statusOptions}
              value={statusFilter}
              onChange={setStatusFilter}
            />
            <CompactDropdown
              label={t("criteria")}
              options={criteriaOptions}
              value={criteriaFilter}
              onChange={setCriteriaFilter}
            />
            <CompactDropdown
              label={t("data")}
              options={dataOptions}
              value={dataFilter}
              onChange={setDataFilter}
            />
            <CompactDropdown
              label={t("duration")}
              options={durationOptions}
              value={durationFilter}
              onChange={setDurationFilter}
            />
            <CompactDropdown
              label={t("rating")}
              options={ratingOptions}
              value={ratingFilter}
              onChange={setRatingFilter}
            />
                <CompactDropdown
                  label={t("agent")}
                  options={agentOptions}
                  value={agentFilter}
                  onChange={setAgentFilter}
                />
            <CompactDropdown
              label={t("language")}
              options={languageOptions}
              value={languageFilter}
              onChange={setLanguageFilter}
            />
            <CompactDropdown
              label={t("user")}
              options={userOptions}
              value={userFilter}
              onChange={setUserFilter}
            />
            <CompactDropdown
              label={t("channel")}
              options={channelOptions}
              value={channelFilter}
              onChange={setChannelFilter}
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="h-6 w-7 shrink-0 rounded-md border-hairline bg-surface-card shadow-none"
                aria-label={t("filterActions")}
              >
                <AppIcon icon={SlidersHorizontal} className="h-4 w-4 text-muted" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="rounded-xl border-hairline bg-surface-card"
            >
              <DropdownMenuItem
                className="text-body-sm"
                onClick={clearAllFilters}
              >
                {t("clearAllFilters")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <p className="text-caption text-muted">
          {t("conversationCount", { count: filteredSessions.length })}
        </p>

        {/* Table */}
        {filteredSessions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <AppIcon icon={SearchIcon} className="mb-3 h-6 w-6 text-muted-soft" />
            <p className="text-body-sm text-muted">
              {t("noMatchingConversations")}
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="mt-2 text-body-sm text-primary hover:underline"
            >
              {t("clearFilters")}
            </button>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="pl-0 pr-3 py-1 text-xs font-medium uppercase tracking-wider text-muted">
                  {t("agent")}
                </TableHead>
                <TableHead className="px-3 py-1 text-xs font-medium uppercase tracking-wider text-muted">
                  {t("title")}
                </TableHead>
                <TableHead className="w-[128px] px-3 py-1 text-xs font-medium uppercase tracking-wider text-muted">
                  {t("date")}
                </TableHead>
                <TableHead className="w-[72px] px-3 py-1 text-right text-xs font-medium uppercase tracking-wider text-muted">
                  {t("duration")}
                </TableHead>
                <TableHead className="w-[72px] px-3 py-1 text-right text-xs font-medium uppercase tracking-wider text-muted">
                  {t("messages")}
                </TableHead>
                <TableHead className="w-[100px] px-3 py-1 text-xs font-medium uppercase tracking-wider text-muted">
                  {t("status")}
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
                      {filteredSessions.map((s) => {
                        const statusCfg =
                          STATUS_CFG[s.status] ?? {
                            labelKey: "",
                            pill: "bg-slate-50 text-slate-700 ring-slate-200",
                          };
                        const title =
                          s.summary ??
                          s.lastMessage?.content?.slice(0, 60) ??
                          t("noMessages");
                        const titleTruncated =
                          (s.summary ?? s.lastMessage?.content ?? "").length >
                          60;
                        const displayAgent = s.agentName ?? t("unassigned");

                        return (
                          <TableRow
                            key={s.id}
                            className="group cursor-pointer border-0 transition-colors duration-200 hover:bg-surface-strong/40"
                            onClick={() => handleRowClick(s.id)}
                          >
                            <TableCell className="py-1.5 pl-0 pr-3">
                              <span className="truncate text-body-sm font-medium text-ink">
                                {displayAgent}
                              </span>
                            </TableCell>

                            <TableCell className="max-w-[260px] px-3 py-1.5">
                              <div className="flex min-w-0 items-center gap-1.5">
                                <ChannelIcon
                                  channel={s.channel}
                                  className="h-3.5 w-3.5 shrink-0 text-muted"
                                />
                                <p className="truncate text-body-sm font-medium text-ink">
                                  {title}
                                  {titleTruncated ? "…" : ""}
                                </p>
                              </div>
                            </TableCell>

                            <TableCell className="px-3 py-1.5">
                              <span
                                className="whitespace-nowrap text-xs text-muted"
                                title={s.createdAt.toISOString()}
                              >
                                {formatSessionDate(s.createdAt, locale)}
                              </span>
                            </TableCell>

                            <TableCell className="px-3 py-1.5 text-right">
                              <span className="tabular-nums text-xs text-muted">
                                {formatDurationDisplay(s.duration)}
                              </span>
                            </TableCell>

                            <TableCell className="px-3 py-1.5 text-right">
                              <span className="tabular-nums text-xs text-muted">
                                {s.messageCount}
                              </span>
                            </TableCell>

                            <TableCell className="px-3 py-1.5">
                              <span
                                className={cn(
                                  "inline-flex items-center rounded-full px-3 py-[2px] text-xs font-semibold ring-1 ring-inset",
                                  statusCfg.pill,
                                )}
                              >
                                {statusCfg.labelKey ? t(statusCfg.labelKey) : s.status}
                              </span>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                )}

        <ConversationDetailSheet
          sessionId={sheetSessionId}
          open={sheetOpen}
          onOpenChange={setSheetOpen}
        />
      </div>
    </TooltipProvider>
  );
}
