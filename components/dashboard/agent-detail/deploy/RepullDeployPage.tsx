import { Suspense } from "react";
import { getTranslations } from "next-intl/server";

import { getRepullSettings } from "@/lib/actions/repull";
import { loadDeployAgent } from "@/lib/dashboard/load-deploy-agent";

import {
  DeployRepullManage,
  type RepullDeployChannel,
} from "./DeployRepullManage";

type Props = {
  agentId: string;
  channel: RepullDeployChannel;
};

export async function RepullDeployPage({ agentId, channel }: Props) {
  const t = await getTranslations("dashboard.agents");
  const agent = await loadDeployAgent(agentId);
  const settingsResult = await getRepullSettings(agentId);

  return (
    <Suspense
      fallback={
        <div className="px-4 py-8 text-body-sm text-muted">
          {t("loadingAgent")}
        </div>
      }
    >
      <DeployRepullManage
        agent={agent}
        channel={channel}
        initialSettings={
          settingsResult.success
            ? settingsResult.data
            : {
                accounts: [],
                autoReplyEnabled: true,
                escalationEmail: null,
                webhookConfigured: false,
                supportedChannels: [],
              }
        }
      />
    </Suspense>
  );
}
