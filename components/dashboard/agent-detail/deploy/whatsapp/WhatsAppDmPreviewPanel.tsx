"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils";

import { WhatsAppChatMock } from "./WhatsAppChatMock";

type PreviewViewport = "desktop" | "mobile";

/** Logical device size. The frame is scaled to fit its box so the type never looks zoomed. */
const DEVICE = {
  mobile: { width: 320, height: 640 },
  desktop: { width: 420, height: 720 },
} as const;

type WhatsAppDmPreviewPanelProps = {
  agentId: string;
  viewport: PreviewViewport;
  onViewportChange: (v: PreviewViewport) => void;
  businessName: string;
  welcomeMessage?: string | null;
  initialSuggestedMessages?: string[];
};

export function WhatsAppDmPreviewPanel({
  agentId,
  viewport,
  onViewportChange,
  businessName,
  welcomeMessage,
  initialSuggestedMessages,
}: WhatsAppDmPreviewPanelProps) {
  const t = useTranslations("dashboard.deploy.messaging.whatsapp.preview");
  const [chatKey, setChatKey] = useState(0);
  const [scale, setScale] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const device = DEVICE[viewport];
  const greeting = welcomeMessage?.trim() || t("welcomeFallback");

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const update = () => {
      const { width, height } = stage.getBoundingClientRect();
      setScale(Math.min(1, width / device.width, height / device.height));
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [device.width, device.height]);

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex shrink-0 items-center justify-between px-6 pt-5 pb-3">
        <h3 className="text-title-sm font-medium text-ink">{t("title")}</h3>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setChatKey((key) => key + 1)}
            className="rounded-md px-2 py-1 text-caption text-muted transition-colors hover:bg-canvas-soft hover:text-ink"
          >
            {t("restart")}
          </button>
          <div className="inline-flex rounded-lg border border-hairline bg-canvas-soft p-0.5">
            {(["desktop", "mobile"] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => onViewportChange(v)}
                className={cn(
                  "rounded-md px-2.5 py-1 text-caption capitalize transition-colors",
                  viewport === v
                    ? "bg-surface-card font-medium text-ink shadow-sm"
                    : "text-muted hover:text-ink",
                )}
              >
                {t(`viewport.${v}`)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-hidden px-6 pb-6">
        <div
          ref={stageRef}
          className="flex min-h-0 flex-1 items-center justify-center rounded-xl bg-canvas-soft/80"
        >
          <div
            className="shrink-0"
            style={{ width: device.width * scale, height: device.height * scale }}
          >
            <div
              className="relative flex flex-col overflow-hidden rounded-[28px] border border-hairline bg-[#0B141A] shadow-[0_2px_8px_rgba(0,0,0,0.06),0_12px_32px_rgba(0,0,0,0.08)]"
              style={{
                width: device.width,
                height: device.height,
                transform: `scale(${scale})`,
                transformOrigin: "top left",
              }}
            >
              <WhatsAppChatMock
                key={chatKey}
                agentId={agentId}
                businessName={businessName}
                welcomeMessage={greeting}
                initialSuggestedMessages={initialSuggestedMessages}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
