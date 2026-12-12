import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { WhatsAppChatMock } from "@/components/dashboard/agent-detail/deploy/whatsapp/WhatsAppChatMock";
import { WhatsAppDeviceFrame } from "@/components/dashboard/agent-detail/deploy/whatsapp/WhatsAppDeviceFrame";
import { loadDeployAgent } from "@/lib/dashboard/load-deploy-agent";
import {
  getInitialSuggestedMessages,
  resolveSuggestedMessagesAction,
} from "@/lib/deploy/suggested-messages-action";
import { noIndexMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = noIndexMetadata;

/** Full-page WhatsApp preview opened from the agent deploy screen. */
export default async function WhatsAppPreviewPage({
  params,
}: {
  params: { agentId: string };
}) {
  const agent = await loadDeployAgent(params.agentId);
  const t = await getTranslations("dashboard.deploy.messaging.whatsapp.preview");
  const initialSuggestedMessages = getInitialSuggestedMessages(
    resolveSuggestedMessagesAction(agent.channels),
  );

  return (
    <main className="flex h-dvh min-h-0 flex-col bg-white p-4 sm:p-6">
      <WhatsAppDeviceFrame viewport="mobile" maxScale={1.5}>
        <WhatsAppChatMock
          agentId={agent.id}
          businessName={agent.name}
          welcomeMessage={agent.welcomeMessage?.trim() || t("welcomeFallback")}
          initialSuggestedMessages={initialSuggestedMessages}
        />
      </WhatsAppDeviceFrame>
    </main>
  );
}
