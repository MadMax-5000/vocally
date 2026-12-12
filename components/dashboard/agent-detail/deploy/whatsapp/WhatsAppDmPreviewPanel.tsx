"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/routing";
import { AppIcon } from "@/components/ui/app-icon";
import { ExternalLink } from "@/lib/icons/app-icons";
import { cn } from "@/lib/utils";

import { WhatsAppChatMock } from "./WhatsAppChatMock";
import { WhatsAppDeviceFrame, type WhatsAppViewport } from "./WhatsAppDeviceFrame";

type WhatsAppDmPreviewPanelProps = {
  agentId: string;
  viewport: WhatsAppViewport;
  onViewportChange: (v: WhatsAppViewport) => void;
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
  const tGeneric = useTranslations("dashboard.deploy.generic");
  const [chatKey, setChatKey] = useState(0);
  const greeting = welcomeMessage?.trim() || t("welcomeFallback");

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 px-6 pt-5 pb-3">
        <h3 className="text-title-sm font-medium text-ink">{t("title")}</h3>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/preview/whatsapp/${agentId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-caption text-muted transition-colors hover:bg-canvas-soft hover:text-ink"
          >
            {tGeneric("openPreview")}
            <AppIcon icon={ExternalLink} size={12} />
          </Link>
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

      <div className="flex min-h-0 flex-1 flex-col px-6 pb-6">
        <WhatsAppDeviceFrame
          viewport={viewport}
          className="rounded-xl bg-canvas-soft/80"
        >
          <WhatsAppChatMock
            key={chatKey}
            agentId={agentId}
            businessName={businessName}
            welcomeMessage={greeting}
            initialSuggestedMessages={initialSuggestedMessages}
          />
        </WhatsAppDeviceFrame>
      </div>
    </div>
  );
}
