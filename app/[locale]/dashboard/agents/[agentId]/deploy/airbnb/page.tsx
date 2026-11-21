import { RepullDeployPage } from "@/components/dashboard/agent-detail/deploy/RepullDeployPage";

export default async function DeployAirbnbPage({
  params,
}: {
  params: { agentId: string };
}) {
  return <RepullDeployPage agentId={params.agentId} channel="airbnb" />;
}
