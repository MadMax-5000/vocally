import { RepullDeployPage } from "@/components/dashboard/agent-detail/deploy/RepullDeployPage";

export default async function DeployBookingPage({
  params,
}: {
  params: { agentId: string };
}) {
  return <RepullDeployPage agentId={params.agentId} channel="booking-com" />;
}
