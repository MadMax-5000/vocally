"use client";

import { useRef, useState } from "react";
import { useLocale } from "next-intl";

import { AppIcon } from "@/components/ui/app-icon";
import type { ChatFormUi } from "@/lib/chat/form-ui";
import type { ChatTimeSlotPickerUi } from "@/lib/chat/ui-blocks";
import { ChevronLeft, ChevronRight, XIcon } from "@/lib/icons/app-icons";
import { cn } from "@/lib/utils";

/**
 * WhatsApp Flow–style sheet used inside the live WhatsApp preview. The chrome
 * copies WhatsApp's dark Flow screen (header, body, sticky footer button).
 */
function SheetShell({
  title,
  closeLabel,
  onClose,
  children,
  footer,
}: {
  title: string;
  closeLabel: string;
  onClose: () => void;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <div className="absolute inset-0 z-20 flex flex-col bg-[#0B141A]" role="dialog" aria-label={title}>
      <div className="flex shrink-0 items-center gap-2 bg-[#202C33] px-2 py-2 text-[#E9EDEF]">
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="flex size-8 items-center justify-center rounded-full hover:bg-white/5"
        >
          <AppIcon icon={XIcon} size={20} />
        </button>
        <p className="min-w-0 flex-1 truncate text-[15px] font-medium">{title}</p>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">{children}</div>
      <div className="shrink-0 border-t border-white/5 bg-[#0B141A] p-3">{footer}</div>
    </div>
  );
}

function utcDate(ymd: string): Date {
  const [year, month, day] = ymd.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

function formatWeekday(date: Date, locale: string): string {
  return new Intl.DateTimeFormat(locale, { weekday: "short", timeZone: "UTC" }).format(date);
}

function formatTimeLabel(time: string, locale: string): string {
  const [hours, minutes] = time.split(":").map(Number);
  return new Intl.DateTimeFormat(locale, {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(2026, 0, 1, hours, minutes)));
}

export function WhatsAppTimeSheet({
  block,
  title,
  closeLabel,
  bookingLabel,
  confirmLabel,
  error,
  onSubmit,
  onClose,
}: {
  block: ChatTimeSlotPickerUi;
  title: string;
  closeLabel: string;
  bookingLabel: string;
  confirmLabel: string;
  error?: string | null;
  onSubmit: (date: string, time: string) => Promise<boolean>;
  onClose: () => void;
}) {
  const locale = useLocale();
  const stripRef = useRef<HTMLDivElement>(null);
  const [selectedDate, setSelectedDate] = useState(block.days[0]?.date ?? "");
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const day = block.days.find((entry) => entry.date === selectedDate) ?? block.days[0];
  if (!day) return null;

  function pickDay(date: string) {
    setSelectedDate(date);
    setSelectedTime(null);
  }

  async function confirm() {
    if (!selectedTime || submitting) return;
    setSubmitting(true);
    const ok = await onSubmit(day.date, selectedTime);
    if (ok) {
      onClose();
      return;
    }
    setSubmitting(false);
  }

  return (
    <SheetShell
      title={title}
      closeLabel={closeLabel}
      onClose={onClose}
      footer={
        <button
          type="button"
          onClick={() => void confirm()}
          disabled={!selectedTime || submitting}
          className="h-10 w-full rounded-md bg-[#00A884] text-[14px] font-medium text-[#0B141A] transition-opacity disabled:opacity-50"
        >
          {submitting ? bookingLabel : confirmLabel}
        </button>
      }
    >
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => stripRef.current?.scrollBy({ left: -140, behavior: "smooth" })}
          aria-label="Previous days"
          className="flex size-7 shrink-0 items-center justify-center rounded-full text-[#8696A0] hover:bg-white/5 hover:text-[#E9EDEF]"
        >
          <AppIcon icon={ChevronLeft} size={16} strokeWidth={2} />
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
                onClick={() => pickDay(entry.date)}
                aria-pressed={isSelected}
                className={cn(
                  "flex min-w-[54px] flex-1 flex-col items-center justify-center gap-0.5 rounded-lg px-2 py-2 transition-colors",
                  isSelected
                    ? "bg-[#00A884] text-[#0B141A]"
                    : "bg-[#1F2C34] text-[#E9EDEF] hover:bg-[#26343D]",
                )}
              >
                <span className="text-[15px] font-medium leading-tight">{date.getUTCDate()}</span>
                <span
                  className={cn(
                    "text-[11px] leading-tight",
                    isSelected ? "text-[#0B141A]/70" : "text-[#8696A0]",
                  )}
                >
                  {formatWeekday(date, locale)}
                </span>
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => stripRef.current?.scrollBy({ left: 140, behavior: "smooth" })}
          aria-label="Next days"
          className="flex size-7 shrink-0 items-center justify-center rounded-full text-[#8696A0] hover:bg-white/5 hover:text-[#E9EDEF]"
        >
          <AppIcon icon={ChevronRight} size={16} strokeWidth={2} />
        </button>
      </div>

      <div className="my-4 h-px bg-white/5" />

      <div className="grid grid-cols-3 gap-2">
        {day.slots.map((time) => {
          const isSelected = time === selectedTime;
          return (
            <button
              key={time}
              type="button"
              onClick={() => setSelectedTime(time)}
              disabled={submitting}
              aria-pressed={isSelected}
              className={cn(
                "h-9 rounded-md text-[13px] transition-colors disabled:opacity-60",
                isSelected
                  ? "bg-[#00A884] font-medium text-[#0B141A]"
                  : "bg-[#1F2C34] text-[#E9EDEF] hover:bg-[#26343D]",
              )}
            >
              {formatTimeLabel(time, locale)}
            </button>
          );
        })}
      </div>

      {day.slots.length === 0 ? (
        <p className="mt-3 text-[13px] text-[#8696A0]">—</p>
      ) : null}

      {error ? (
        <p className="mt-3 text-[13px] text-[#F15C6D]" role="alert">
          {error}
        </p>
      ) : null}
    </SheetShell>
  );
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+]?[\d\s().-]{6,30}$/;

const fieldClass =
  "mt-1 w-full rounded-md border border-[#2A3942] bg-[#111B21] px-3 py-2 text-[14px] text-[#E9EDEF] placeholder:text-[#8696A0] focus:border-[#00A884] focus:outline-none";

export function WhatsAppFormSheet({
  form,
  closeLabel,
  labels,
  submitting,
  error,
  onSubmit,
  onClose,
}: {
  form: ChatFormUi;
  closeLabel: string;
  labels: { required: string; invalidEmail: string; invalidPhone: string };
  submitting: boolean;
  error?: string | null;
  onSubmit: (values: Record<string, string>) => Promise<void>;
  onClose: () => void;
}) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  function setValue(id: string, value: string) {
    setValues((prev) => ({ ...prev, [id]: value }));
    setErrors((prev) => {
      if (!prev[id]) return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;

    const nextErrors: Record<string, string> = {};
    const normalized: Record<string, string> = {};
    for (const field of form.fields) {
      const value = (values[field.id] ?? "").trim();
      if (!value) {
        if (field.required) nextErrors[field.id] = labels.required;
        continue;
      }
      if (field.type === "email" && !EMAIL_RE.test(value)) {
        nextErrors[field.id] = labels.invalidEmail;
      }
      if (field.type === "phone" && !PHONE_RE.test(value)) {
        nextErrors[field.id] = labels.invalidPhone;
      }
      normalized[field.id] = value;
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    await onSubmit(normalized);
  }

  return (
    <SheetShell
      title={form.title}
      closeLabel={closeLabel}
      onClose={onClose}
      footer={
        <button
          type="submit"
          form="whatsapp-preview-form"
          disabled={submitting}
          className="h-10 w-full rounded-md bg-[#00A884] text-[14px] font-medium text-[#0B141A] transition-opacity disabled:opacity-50"
        >
          {form.submitLabel}
        </button>
      }
    >
      <form id="whatsapp-preview-form" onSubmit={(e) => void submit(e)} noValidate>
        {form.description ? (
          <p className="mb-4 text-[13px] leading-relaxed text-[#8696A0]">{form.description}</p>
        ) : null}

        <div className="space-y-3">
          {form.fields.map((field) => {
            const fieldId = `whatsapp-preview-${form.formId}-${field.id}`;
            return (
              <div key={field.id}>
                <label htmlFor={fieldId} className="text-[13px] text-[#8696A0]">
                  {field.label}
                  {field.required ? <span aria-hidden> *</span> : null}
                </label>
                {field.type === "textarea" ? (
                  <textarea
                    id={fieldId}
                    value={values[field.id] ?? ""}
                    onChange={(e) => setValue(field.id, e.target.value)}
                    placeholder={field.placeholder}
                    rows={3}
                    disabled={submitting}
                    className={cn(fieldClass, "min-h-[72px] resize-y")}
                  />
                ) : field.type === "select" ? (
                  <select
                    id={fieldId}
                    value={values[field.id] ?? ""}
                    onChange={(e) => setValue(field.id, e.target.value)}
                    disabled={submitting}
                    className={fieldClass}
                  >
                    <option value="">{field.placeholder ?? "—"}</option>
                    {(field.options ?? []).map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id={fieldId}
                    type={field.type === "email" ? "email" : field.type === "phone" ? "tel" : "text"}
                    value={values[field.id] ?? ""}
                    onChange={(e) => setValue(field.id, e.target.value)}
                    placeholder={field.placeholder}
                    disabled={submitting}
                    className={fieldClass}
                  />
                )}
                {errors[field.id] ? (
                  <p className="mt-1 text-[12px] text-[#F15C6D]">{errors[field.id]}</p>
                ) : null}
              </div>
            );
          })}
        </div>

        {error ? (
          <p className="mt-3 text-[13px] text-[#F15C6D]" role="alert">
            {error}
          </p>
        ) : null}
      </form>
    </SheetShell>
  );
}
