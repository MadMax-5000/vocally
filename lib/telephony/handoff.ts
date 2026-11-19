import { prisma } from "@/lib/db/prisma";

/**
 * Resolves the human handoff number for an agent: the Phone settings value
 * first, then the platform-wide HANDOFF_PHONE_NUMBER fallback.
 */
export async function getHandoffPhoneNumber(agentId: string | null): Promise<string> {
  if (agentId) {
    try {
      const channel = await prisma.agentChannel.findFirst({
        where: { agentId, channel: "VOICE_CALLS" },
        select: { config: true },
      });
      if (channel?.config && typeof channel.config === "object") {
        const cfg = channel.config as Record<string, unknown>;
        if (typeof cfg.handoffPhone === "string" && cfg.handoffPhone.trim().length > 0) {
          return cfg.handoffPhone.trim();
        }
      }
    } catch {
      // fall through to env
    }
  }

  const envVar = process.env.HANDOFF_PHONE_NUMBER?.trim();
  if (envVar) return envVar;

  throw new Error(
    "No handoff phone number configured. Set handoffPhone in Phone settings or HANDOFF_PHONE_NUMBER env var.",
  );
}
