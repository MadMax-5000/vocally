"use client";

import { useEffect, useState } from "react";

import { ChatWidget } from "@/components/chat/ChatWidget";
import { ChatWidgetFloating } from "@/components/chat/ChatWidgetFloating";
import { MockSiteFrame } from "@/components/chat/MockSiteFrame";
import { isProductAssistantAgent } from "@/lib/ai/product-assistant-agent";
import type { PublicWidgetPageData } from "@/lib/deploy/load-widget-settings";
import type { WidgetEmbedLayout } from "@/lib/deploy/web-chat-config";

type WidgetPageClientProps = {
  data: PublicWidgetPageData;
  layout?: WidgetEmbedLayout;
  /** Shopify storefront domain, when this widget is embedded by the theme app extension. */
  shop?: string;
  /** Signed storefront context issued by the Shopify app proxy. */
  shopCtx?: string;
  /** Advisory page context (current product, cart summary) from the storefront. */
  context?: string;
};

/**
 * The widget page is normally loaded inside a small transparent iframe on the
 * customer's site. Opened top-level (dashboard "open preview", demo recording),
 * there is no page around it — so we give it the ghost site to float over.
 * Compared after mount to keep the server and client trees identical.
 */
function useIsTopLevel(): boolean {
  const [isTopLevel, setIsTopLevel] = useState(false);

  useEffect(() => {
    setIsTopLevel(window.self === window.top);
  }, []);

  return isTopLevel;
}

export function WidgetPageClient({
  data,
  layout = "inline",
  shop,
  shopCtx,
  context,
}: WidgetPageClientProps) {
  const { settings } = data;
  const isTopLevel = useIsTopLevel();

  const chatProps = {
    agentId: data.agentId,
    widgetToken: data.widgetToken,
    agentName: data.displayName,
    welcomeMessage: data.welcomeMessage,
    appearance: settings.appearance,
    primaryColor: settings.primaryColor,
    placeholder: settings.placeholder,
    suggestedMessagesAction: settings.suggestedMessagesAction,
    customButtonsAction: settings.customButtonsAction,
    deployment: "widget" as const,
    voiceToTextEnabled: settings.voiceToTextEnabled || isProductAssistantAgent(data.agentId),
    showPoweredBy: true,
    ...(shop ? { shop } : {}),
    ...(shop && shopCtx ? { shopCtx } : {}),
    ...(context ? { context } : {}),
  };

  if (layout === "floating") {
    if (isTopLevel) {
      return (
        <MockSiteFrame variant="page" mode="floating">
          <ChatWidgetFloating
            {...chatProps}
            bubbleColor={settings.bubbleColor}
            autoShowWelcomePopup={settings.autoShowWelcomePopup}
            autoShowWelcomePopupMobile={settings.autoShowWelcomePopupMobile}
            welcomePopupDelaySec={settings.welcomePopupDelaySec}
          />
        </MockSiteFrame>
      );
    }

    return (
      <div className="h-dvh w-full overflow-hidden bg-transparent">
        <style>{`html,body{background:transparent !important}`}</style>
        <ChatWidgetFloating
          {...chatProps}
          bubbleColor={settings.bubbleColor}
          autoShowWelcomePopup={settings.autoShowWelcomePopup}
          autoShowWelcomePopupMobile={settings.autoShowWelcomePopupMobile}
          welcomePopupDelaySec={settings.welcomePopupDelaySec}
        />
      </div>
    );
  }

  return (
    <div className="h-dvh w-full overflow-hidden bg-transparent">
      <ChatWidget
        {...chatProps}
        className="h-full w-full rounded-none border-0 shadow-none"
      />
    </div>
  );
}
