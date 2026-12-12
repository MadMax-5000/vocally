"use client";

import { AppIcon } from "@/components/ui/app-icon";
import { LoaderIcon } from "@/lib/icons/app-icons";
import { cn } from "@/lib/utils";

type ChatTraceProps = {
  label: string;
  /** Raw tool names from the stream; rendered as the steps the agent took. */
  tools?: string[];
  tone?: "light" | "dark";
  className?: string;
};

/** `check_order_status` -> `Check order status` */
function humanTool(name: string): string {
  const words = name.replace(/_/g, " ").trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/**
 * AI Elements trace line: one running summary plus the steps in progress.
 * Replaces the bare "Thinking" spinner and typing dots.
 */
export function ChatTrace({
  label,
  tools = [],
  tone = "light",
  className,
}: ChatTraceProps) {
  const isDark = tone === "dark";
  const steps = tools.slice(0, 3).map(humanTool);

  return (
    <div className={cn("flex items-start gap-2", className)} role="status" aria-live="polite">
      <AppIcon
        icon={LoaderIcon}
        strokeWidth={2}
        className={cn(
          "mt-0.5 size-3.5 shrink-0 animate-spin",
          isDark ? "text-[#8696A0]" : "text-muted",
        )}
      />
      <div className="min-w-0">
        <p
          className={cn(
            "text-xs leading-relaxed",
            isDark ? "text-[#e9edef]" : "text-muted",
          )}
        >
          {label}
        </p>
        {steps.length > 0 ? (
          <ul
            className={cn(
              "mt-1 space-y-0.5 text-[11px] leading-relaxed",
              isDark ? "text-[#8696A0]" : "text-muted-soft",
            )}
          >
            {steps.map((step, index) => (
              <li key={`${step}-${index}`}>{step}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
