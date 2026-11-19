"use client";

import { useRef, useState } from "react";

import { AppIcon } from "@/components/ui/app-icon";
import type { ChatTimeSlotPickerUi } from "@/lib/chat/ui-blocks";
import { ChevronLeft, ChevronRight } from "@/lib/icons/app-icons";
import { cn } from "@/lib/utils";

type ChatTimeSlotPickerProps = {
  block: ChatTimeSlotPickerUi;
  disabled?: boolean;
  error?: string | null;
  /** `glass` nests the picker in the floating panel's Liquid Glass material. */
  tone?: "surface" | "glass";
  /** Resolves `true` when the slot was booked, so the block can lock itself. */
  onSubmit: (date: string, time: string) => Promise<boolean>;
};

function utcDate(ymd: string): Date {
  const [year, month, day] = ymd.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

function formatWeekday(date: Date): string {
  return new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    timeZone: "UTC",
  }).format(date);
}

function formatDayLabel(ymd: string): string {
  return new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(utcDate(ymd));
}

/** `HH:MM` wall clock → the visitor's locale format (12h or 24h). */
function formatTimeLabel(time: string): string {
  const [hours, minutes] = time.split(":").map(Number);
  const date = new Date(Date.UTC(2026, 0, 1, hours, minutes));
  return new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  }).format(date);
}

export function ChatTimeSlotPicker({
  block,
  disabled = false,
  error = null,
  tone = "surface",
  onSubmit,
}: ChatTimeSlotPickerProps) {
  const stripRef = useRef<HTMLDivElement>(null);
  const [selectedDate, setSelectedDate] = useState(block.days[0]?.date ?? "");
  const [pending, setPending] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<{ date: string; time: string } | null>(
    null,
  );

  const isGlass = tone === "glass";
  const cardClass = isGlass
    ? "rounded-[22px] border border-[color:var(--glass-hairline)] bg-[color:var(--glass-fill)] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-xl"
    : "rounded-xl border border-hairline bg-surface-card p-3 shadow-[0_4px_16px_rgba(0,0,0,0.04)]";
  const chipClass = isGlass
    ? "border-[color:var(--glass-hairline)] bg-[color:var(--glass-fill-strong)]"
    : "border-hairline bg-surface-card";
  const chipHoverClass = isGlass
    ? "hover:border-[color:var(--glass-text-soft)]"
    : "hover:border-hairline-strong";
  const textClass = isGlass ? "text-[color:var(--glass-text)]" : "text-ink";
  const textSoftClass = isGlass
    ? "text-[color:var(--glass-text-soft)]"
    : "text-muted";
  const dividerClass = isGlass
    ? "bg-[color:var(--glass-hairline)]"
    : "bg-hairline";

  if (block.days.length === 0) return null;

  if (confirmed) {
    return (
      <div className={cardClass}>
        <p className={cn("text-body-sm font-medium", textClass)}>
          Time selected
        </p>
        <p className={cn("mt-0.5 text-caption", textSoftClass)}>
          {formatDayLabel(confirmed.date)} · {formatTimeLabel(confirmed.time)}
        </p>
      </div>
    );
  }

  const day = block.days.find((d) => d.date === selectedDate) ?? block.days[0];
  const isLocked = disabled || pending !== null;

  function scrollDays(direction: -1 | 1) {
    stripRef.current?.scrollBy({ left: direction * 160, behavior: "smooth" });
  }

  async function pick(time: string) {
    if (isLocked) return;
    setPending(time);
    const ok = await onSubmit(day.date, time);
    setPending(null);
    if (ok) setConfirmed({ date: day.date, time });
  }

  return (
    <div className={cardClass}>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => scrollDays(-1)}
          aria-label="Previous days"
          className={cn(
            "flex size-7 shrink-0 items-center justify-center rounded-full transition-colors disabled:pointer-events-none disabled:opacity-40",
            textSoftClass,
            isGlass
              ? "hover:bg-[color:var(--glass-fill)] hover:text-[color:var(--glass-text)]"
              : "hover:bg-canvas-soft hover:text-ink",
          )}
        >
          <AppIcon icon={ChevronLeft} className="size-4" strokeWidth={2} />
        </button>

        <div
          ref={stripRef}
          className="flex min-w-0 flex-1 gap-2 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {block.days.map((entry) => {
            const date = utcDate(entry.date);
            const isSelected = entry.date === day.date;
            return (
              <button
                key={entry.date}
                type="button"
                onClick={() => setSelectedDate(entry.date)}
                disabled={isLocked}
                aria-pressed={isSelected}
                aria-label={formatDayLabel(entry.date)}
                className={cn(
                  "flex min-w-[58px] flex-1 flex-col items-center justify-center gap-0.5 rounded-lg border px-2 py-2 transition-colors disabled:cursor-not-allowed",
                  isSelected
                    ? "border-ink bg-ink text-canvas-soft"
                    : cn(chipClass, textClass, chipHoverClass),
                )}
              >
                <span className="text-[15px] font-medium leading-tight">
                  {date.getUTCDate()}
                </span>
                <span
                  className={cn(
                    "text-caption leading-tight",
                    isSelected ? "text-canvas-soft/75" : textSoftClass,
                  )}
                >
                  {formatWeekday(date)}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => scrollDays(1)}
          aria-label="Next days"
          className={cn(
            "flex size-7 shrink-0 items-center justify-center rounded-full transition-colors disabled:pointer-events-none disabled:opacity-40",
            textSoftClass,
            isGlass
              ? "hover:bg-[color:var(--glass-fill)] hover:text-[color:var(--glass-text)]"
              : "hover:bg-canvas-soft hover:text-ink",
          )}
        >
          <AppIcon icon={ChevronRight} className="size-4" strokeWidth={2} />
        </button>
      </div>

      <div className={cn("my-3 h-px", dividerClass)} />

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {day.slots.map((time) => (
          <button
            key={time}
            type="button"
            onClick={() => void pick(time)}
            disabled={isLocked}
            className={cn(
              "h-9 rounded-md border text-body-sm transition-colors disabled:cursor-not-allowed",
              pending === time
                ? "border-ink bg-ink text-canvas-soft"
                : cn(chipClass, textClass, chipHoverClass, "disabled:opacity-60"),
            )}
          >
            {pending === time ? "Booking…" : formatTimeLabel(time)}
          </button>
        ))}
      </div>

      {day.slots.length === 0 ? (
        <p className={cn("text-caption", textSoftClass)}>
          No times left on this day. Try another day.
        </p>
      ) : null}

      {error ? (
        <p
          className={cn(
            "mt-2 text-caption",
            isGlass ? "text-rose-500" : "text-error",
          )}
          role="alert"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
