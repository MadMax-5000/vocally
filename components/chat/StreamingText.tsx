"use client";

import { useEffect, useState } from "react";

import {
  ChatMarkdown,
  type ChatMarkdownVariant,
} from "@/components/chat/ChatMarkdown";
import { cn } from "@/lib/utils";

import styles from "./StreamingText.module.css";

/** Revealed already, so a remount (history toggle, tab switch) does not retype. */
const settled = new Set<string>();

/** ~250 chars/second: faster than reading, slow enough to see on a batched reply. */
const CHARS_PER_TICK = 3;
const TICK_MS = 12;

type StreamingTextProps = {
  /** Message id; the reveal runs once per id. */
  id: string;
  text: string;
  variant: ChatMarkdownVariant;
  className?: string;
};

/**
 * Streams text into view a few characters at a time, then hands off to
 * ChatMarkdown. Pacing lives here so a provider that batches its whole answer
 * into one chunk still reads as typing instead of a dump.
 */
export function StreamingText({
  id,
  text,
  variant,
  className,
}: StreamingTextProps) {
  const [shown, setShown] = useState(() =>
    settled.has(id) ? text.length : 0,
  );
  const done = shown >= text.length;

  useEffect(() => {
    if (done) {
      settled.add(id);
      return;
    }
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setShown(text.length);
      return;
    }
    const timer = setInterval(() => {
      setShown((prev) => Math.min(prev + CHARS_PER_TICK, text.length));
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [done, id, text.length]);

  if (done) {
    return <ChatMarkdown content={text} variant={variant} className={className} />;
  }

  return (
    <div className={cn("whitespace-pre-wrap break-words", className)}>
      {text.slice(0, shown)}
      <span className={styles.caret} aria-hidden />
    </div>
  );
}
