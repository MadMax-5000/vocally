import type { AgentChannelType, Channel } from "@prisma/client";

/** OTA channels supported by the Repull integration. */
export type RepullOtaChannel = Extract<Channel, "AIRBNB" | "BOOKING_COM">;

export const REPULL_SUPPORTED_CHANNELS: Array<{
  id: RepullOtaChannel;
  label: string;
  provider: "airbnb" | "booking";
  iconSrc: string;
}> = [
  {
    id: "AIRBNB",
    label: "Airbnb",
    provider: "airbnb",
    iconSrc: "/svg/airbnb.svg",
  },
  {
    id: "BOOKING_COM",
    label: "Booking.com",
    provider: "booking",
    iconSrc: "/svg/booking-com.svg",
  },
];

export function normalizeRepullProvider(provider: string): string {
  const value = provider.trim().toLowerCase();
  if (value === "booking-extranet-login" || value === "booking_extranet") {
    return "booking_extranet";
  }
  return value;
}

/** Map a Repull provider (or conversation platform) to the Anselio channel. */
export function repullChannelForProvider(
  provider: string | null | undefined,
): RepullOtaChannel | null {
  if (!provider) return null;
  switch (normalizeRepullProvider(provider)) {
    case "airbnb":
      return "AIRBNB";
    case "booking":
    case "booking_extranet":
      return "BOOKING_COM";
    default:
      return null;
  }
}

/** Map a Repull provider to the Anselio agent channel toggle. */
export function repullAgentChannelForProvider(
  provider: string | null | undefined,
): AgentChannelType | null {
  return repullChannelForProvider(provider);
}

export function repullChannelLabel(channel: RepullOtaChannel): string {
  return channel === "AIRBNB" ? "Airbnb" : "Booking.com";
}

/** Providers accepted by the hosted Connect picker for a deployment card. */
export function repullAllowedProvidersForScope(
  scope: "airbnb" | "booking" | "ota",
): string[] {
  if (scope === "airbnb") return ["airbnb"];
  if (scope === "booking") return ["booking", "booking-extranet-login"];
  return ["airbnb", "booking", "booking-extranet-login"];
}
