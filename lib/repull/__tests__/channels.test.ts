import { describe, expect, it } from "vitest";

import {
  normalizeRepullProvider,
  repullAgentChannelForProvider,
  repullAllowedProvidersForScope,
  repullChannelForProvider,
  REPULL_SUPPORTED_CHANNELS,
} from "../channels";

describe("Repull channel mapping", () => {
  it("exposes Airbnb and Booking.com as separate channels", () => {
    expect(REPULL_SUPPORTED_CHANNELS.map((channel) => channel.id)).toEqual([
      "AIRBNB",
      "BOOKING_COM",
    ]);
  });

  it("normalizes Booking.com Extranet provider variants", () => {
    expect(normalizeRepullProvider("booking")).toBe("booking");
    expect(normalizeRepullProvider("booking_extranet")).toBe("booking_extranet");
    expect(normalizeRepullProvider("booking-extranet-login")).toBe(
      "booking_extranet",
    );
    expect(normalizeRepullProvider(" AIRBNB ")).toBe("airbnb");
  });

  it("maps every supported provider to the right session and agent channel", () => {
    expect(repullChannelForProvider("airbnb")).toBe("AIRBNB");
    expect(repullChannelForProvider("booking")).toBe("BOOKING_COM");
    expect(repullChannelForProvider("booking_extranet")).toBe("BOOKING_COM");
    expect(repullChannelForProvider("booking-extranet-login")).toBe("BOOKING_COM");
    expect(repullChannelForProvider(null)).toBeNull();
    expect(repullChannelForProvider("vrbo")).toBeNull();

    expect(repullAgentChannelForProvider("airbnb")).toBe("AIRBNB");
    expect(repullAgentChannelForProvider("booking")).toBe("BOOKING_COM");
  });

  it("limits the hosted picker to the requested OTA providers", () => {
    expect(repullAllowedProvidersForScope("airbnb")).toEqual(["airbnb"]);
    expect(repullAllowedProvidersForScope("booking")).toEqual([
      "booking",
      "booking-extranet-login",
    ]);
    expect(repullAllowedProvidersForScope("ota")).toEqual([
      "airbnb",
      "booking",
      "booking-extranet-login",
    ]);
  });
});
