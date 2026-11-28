"use client";

import type { ReactNode } from "react";

import { AppIcon } from "@/components/ui/app-icon";
import { Eye } from "@/lib/icons/app-icons";
import { cn } from "@/lib/utils";

type MockSiteFrameProps = {
  /** Faux address rendered in the browser chrome. Panel variant only. */
  url?: string;
  /** Optional annotation chip copy — tells the viewer this is their own site. */
  label?: string;
  /**
   * `floating` anchors the widget to the bottom-end of the page (real embed behavior).
   * `inline` centers it so the embedded card reads as a page section.
   */
  mode?: "floating" | "inline";
  /**
   * `panel` = compact dashboard preview with browser chrome.
   * `page` = full-screen ghost site, no chrome (the viewer's real browser already
   * provides it), used to record widget demos.
   */
  variant?: "panel" | "page";
  className?: string;
  children: ReactNode;
};

/**
 * Abstracted "your website" page behind the widget.
 *
 * Deliberately a ghost wireframe rather than a realistic screenshot: it reads as a
 * website at a glance without pretending to be a specific brand, and it keeps the
 * widget as the only high-contrast element on the page.
 */
export function MockSiteFrame({
  url,
  label,
  mode = "floating",
  variant = "panel",
  className,
  children,
}: MockSiteFrameProps) {
  const isPage = variant === "page";

  return (
    <div
      className={cn(
        "relative flex min-h-0 flex-col overflow-hidden",
        isPage
          ? "h-dvh w-full bg-surface-card"
          : "flex-1 rounded-xl bg-canvas-soft/80 p-3 pt-9",
        className,
      )}
    >
      <div
        className={cn(
          "flex min-h-0 flex-1 flex-col overflow-hidden bg-surface-card",
          isPage
            ? "border-0"
            : "rounded-lg border border-hairline shadow-[0_2px_8px_rgba(0,0,0,0.06),0_12px_32px_rgba(0,0,0,0.08)]",
        )}
      >
        {!isPage && url ? (
          <div
            aria-hidden
            className="relative flex h-8 shrink-0 items-center gap-1.5 border-b border-hairline-soft bg-canvas-soft/50 px-3"
          >
            <span className="size-2 shrink-0 rounded-full bg-[#ff5f57]" />
            <span className="size-2 shrink-0 rounded-full bg-[#febc2e]" />
            <span className="size-2 shrink-0 rounded-full bg-[#28c840]" />
            <div
              dir="ltr"
              className="absolute left-1/2 top-1/2 flex h-5 max-w-[62%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-hairline bg-surface-card px-3"
            >
              <span className="truncate text-[10px] leading-none text-muted-soft">{url}</span>
            </div>
          </div>
        ) : null}

        <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
          <div
            aria-hidden
            className={cn(
              "flex shrink-0 items-center border-b border-hairline-soft",
              isPage ? "h-14 gap-3 px-6" : "h-10 gap-2.5 px-4",
            )}
          >
            <span
              className={cn(
                "shrink-0 rounded-[5px] bg-surface-strong",
                isPage ? "size-5" : "size-4",
              )}
            />
            <span
              className={cn(
                "shrink-0 rounded-full bg-hairline-soft",
                isPage ? "h-2 w-20" : "h-1.5 w-14",
              )}
            />
            <div className={cn("ms-auto flex items-center", isPage ? "gap-4" : "gap-2.5")}>
              <span className={cn("rounded-full bg-hairline-soft", isPage ? "h-2 w-12" : "h-1.5 w-8")} />
              <span className={cn("rounded-full bg-hairline-soft", isPage ? "h-2 w-16" : "h-1.5 w-10")} />
              <span className={cn("rounded-full bg-hairline-soft", isPage ? "h-2 w-10" : "h-1.5 w-7")} />
              <span
                className={cn(
                  "shrink-0 rounded-md bg-surface-strong",
                  isPage ? "h-7 w-20" : "h-5 w-14",
                )}
              />
            </div>
          </div>

          <div
            aria-hidden
            className={cn(
              "flex min-h-0 flex-1 flex-col overflow-hidden",
              isPage ? "px-8 pt-12" : "px-5 pt-6",
            )}
          >
            <span
              className={cn(
                "block rounded-full bg-surface-strong",
                isPage ? "h-3.5 w-[46%]" : "h-2.5 w-[54%]",
              )}
            />
            <span
              className={cn(
                "block rounded-full bg-surface-strong",
                isPage ? "mt-3 h-3.5 w-[30%]" : "mt-2 h-2.5 w-[36%]",
              )}
            />
            <span
              className={cn(
                "block rounded-full bg-hairline-soft",
                isPage ? "mt-6 h-2 w-[54%]" : "mt-3.5 h-1.5 w-[62%]",
              )}
            />
            <span
              className={cn(
                "block rounded-full bg-hairline-soft",
                isPage ? "mt-2.5 h-2 w-[42%]" : "mt-1.5 h-1.5 w-[48%]",
              )}
            />
            <span
              className={cn(
                "block rounded-md bg-surface-strong",
                isPage ? "mt-7 h-9 w-28" : "mt-4 h-7 w-20",
              )}
            />

            <div
              className={cn(
                "grid",
                isPage
                  ? "mt-10 min-h-0 flex-1 grid-cols-3 grid-rows-2 gap-4 pb-10"
                  : "mt-6 grid-cols-3 gap-2.5",
              )}
            >
              {Array.from({ length: isPage ? 6 : 3 }).map((_, index) => (
                <span
                  key={index}
                  className={cn(
                    "block bg-surface-strong/70",
                    isPage ? "rounded-xl" : "h-20 rounded-lg",
                  )}
                />
              ))}
            </div>
          </div>

          <div
            aria-hidden
            className={cn(
              "mt-auto flex shrink-0 items-center border-t border-hairline-soft bg-canvas-soft/40",
              isPage ? "h-20 gap-3 px-6" : "h-14 gap-2.5 px-4",
            )}
          >
            <span className={cn("rounded-[4px] bg-surface-strong", isPage ? "size-4" : "size-3")} />
            <span
              className={cn("rounded-full bg-hairline-soft", isPage ? "h-2 w-24" : "h-1.5 w-16")}
            />
            <div className={cn("ms-auto flex items-center", isPage ? "gap-3" : "gap-2")}>
              <span
                className={cn("rounded-full bg-hairline-soft", isPage ? "h-2 w-12" : "h-1.5 w-8")}
              />
              <span
                className={cn("rounded-full bg-hairline-soft", isPage ? "h-2 w-12" : "h-1.5 w-8")}
              />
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

      {label ? (
        <span className="pointer-events-none absolute start-3 top-2 inline-flex items-center gap-1.5 rounded-full bg-surface-strong px-2.5 py-1 text-[12px] font-semibold uppercase leading-[1.4] tracking-[0.96px] text-ink">
          <AppIcon icon={Eye} className="size-3" strokeWidth={2} />
          {label}
        </span>
      ) : null}
    </div>
  );
}
