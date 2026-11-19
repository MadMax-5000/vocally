import { DeployShopifyManage } from "@/components/dashboard/agent-detail/deploy/DeployShopifyManage";
import { emptyShopifySettings, getShopifySettings } from "@/lib/actions/shopify";
import { loadDeployAgent } from "@/lib/dashboard/load-deploy-agent";

export default async function DeployShopifyPage({
  params,
}: {
  params: { agentId: string };
}) {
  const agent = await loadDeployAgent(params.agentId);
  const settings = await getShopifySettings(params.agentId);

  return (
    <DeployShopifyManage
      agent={agent}
      initialSettings={settings.success ? settings.data : await emptyShopifySettings()}
    />
  );
}
