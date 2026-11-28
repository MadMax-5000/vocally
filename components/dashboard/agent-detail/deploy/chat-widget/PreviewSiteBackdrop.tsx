"use client";

import type { ReactNode } from "react";

import { AppIcon } from "@/components/ui/app-icon";
import { Eye } from "@/lib/icons/app-icons";
import { cn } from "@/lib/utils";

type PreviewSiteBackdropProps = {
  /** Faux address rendered in the browser chrome. */
  url: string;
  /** Annotation chip copy — tells the viewer this is their own site. */
  label: string;
  /**
   * `floating` anchors the widget to the bottom-end of the page (real embed behavior).
   * `inline` centers it so the embedded card reads as a page section.
   */
  mode?: "floating" | "inline";
  className?: string;
  children: ReactNode;
};

/**
 * Abstracted "your website" page behind the widget preview.
 *
 * Deliberately a ghost wireframe rather than a realistic screenshot: it reads as a
 * website at a glance without pretending to be a specific brand, and it keeps the
 * widget as the only high-contrast element in the frame.
 */
export function PreviewSiteBackdrop({
  url,
  label,
  mode = "floating",
  className,
  children,
}: PreviewSiteBackdropProps) {
  return (
    <div
      className={cn(
        "relative flex min-h-0 flex-1 overflow-hidden rounded-xl bg-canvas-soft/80 p-3 pt-9",
        className,
      )}
    >
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-lg border border-hairline bg-surface-card shadow-[0_2px_8px_rgba(0,0,0,0.06),0_12px_32px_rgba(0,0,0,0.08)]">
        <div
          aria-hidden
          className="relative flex h-8 shrink-0 items-center gap-1.5 border-b border-hairline-soft bg-canvas-soft/50 px-3"
        >
          <span className="size-2 shrink-0 rounded-full bg-hairline-strong" />
          <span className="size-2 shrink-0 rounded-full bg-hairline-strong" />
          <span className="size-2 shrink-0 rounded-full bg-hairline-strong" />
          <div
            dir="ltr"
            className="absolute left-1/2 top-1/2 flex h-5 max-w-[62%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-hairline bg-surface-card px-3"
          >
            <span className="truncate text-[10px] leading-none text-muted-soft">{url}</span>
          </div>
        </div>

        <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
          <div
            aria-hidden
            className="flex h-10 shrink-0 items-center gap-2.5 border-b border-hairline-soft px-4"
          >
            <span className="size-4 shrink-0 rounded-[5px] bg-surface-strong" />
            <span className="h-1.5 w-14 shrink-0 rounded-full bg-hairline-soft" />
            <div className="ms-auto flex items-center gap-2.5">
              <span className="h-1.5 w-8 rounded-full bg-hairline-soft" />
              <span className="h-1.5 w-10 rounded-full bg-hairline-soft" />
              <span className="h-1.5 w-7 rounded-full bg-hairline-soft" />
              <span className="h-5 w-14 shrink-0 rounded-md bg-surface-strong" />
            </div>
          </div>

          <div aria-hidden className="min-h-0 flex-1 overflow-hidden px-5 pt-6">
            <span className="block h-2.5 w-[54%] rounded-full bg-surface-strong" />
            <span className="mt-2 block h-2.5 w-[36%] rounded-full bg-surface-strong" />
            <span className="mt-3.5 block h-1.5 w-[62%] rounded-full bg-hairline-soft" />
            <span className="mt-1.5 block h-1.5 w-[48%] rounded-full bg-hairline-soft" />
            <span className="mt-4 block h-7 w-20 rounded-md bg-surface-strong" />

            <div className="mt-6 grid grid-cols-3 gap-2.5">
              {[0, 1, 2].map((index) => (
                <span
                  key={index}
                  className="block h-20 rounded-lg bg-surface-strong/70"
                />
              ))}
            </div>
          </div>

          <div
            aria-hidden
            className="mt-auto flex h-14 shrink-0 items-center gap-2.5 border-t border-hairline-soft bg-canvas-soft/40 px-4"
          >
            <span className="size-3 rounded-[4px] bg-surface-strong" />
            <span className="h-1.5 w-16 rounded-full bg-hairline-soft" />
            <div className="ms-auto flex items-center gap-2">
              <span className="h-1.5 w-8 rounded-full bg-hairline-soft" />
              <span className="h-1.5 w-8 rounded-full bg-hairline-soft" />
            </div>
          </div>

          {mode === "floating" ? (
            children
          ) : (
            <div className="absolute inset-0 flex items-center justify-center p-5">
              {children}
            </div>
          )}
        </div>
      </div>

      <span className="pointer-events-none absolute start-3 top-2 inline-flex items-center gap-1.5 rounded-full bg-surface-strong px-2.5 py-1 text-[12px] font-semibold uppercase leading-[1.4] tracking-[0.96px] text-ink">
        <AppIcon icon={Eye} className="size-3" strokeWidth={2} />
        {label}
      </span>
    </div>
  );
}
