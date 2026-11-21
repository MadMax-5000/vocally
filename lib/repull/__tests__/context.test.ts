import { describe, expect, it } from "vitest";

import { buildPropertyContext, buildRepullAiContext, buildReservationContext } from "../context";

describe("Repull AI context", () => {
  it("builds a concise property context without sensitive fields", () => {
    const context = buildPropertyContext({
      id: "p-1",
      publicName: "Casa Atlas",
      address: "Rue 1",
      addressDetails: "12 Rue 1, Marrakech",
      city: "Marrakech",
    });

    expect(context).toContain("Property: Casa Atlas");
    expect(context).toContain("Address: 12 Rue 1, Marrakech");
    expect(context).toContain("City: Marrakech");
    expect(context).not.toContain("wi-fi");
  });

  it("formats stay dates and ignores empty values", () => {
    const context = buildReservationContext({
      id: "res-1",
      confirmationCode: "CONF1",
      listingName: "Casa Atlas",
      primaryGuest: { firstName: "Sarah", lastName: "Benali" },
      checkIn: "2026-11-21T15:00:00Z",
      checkOut: "2026-11-24T11:00:00Z",
      checkInTime: "15:00",
      status: "confirmed",
      guestNotes: "   ",
    });

    expect(context).toContain("Reservation: CONF1");
    expect(context).toContain("Guest: Sarah Benali");
    expect(context).toContain("Stay: 2026-11-21 → 2026-11-24");
    expect(context).toContain("Check-in time: 15:00");
    expect(context).not.toContain("Guest notes");
  });

  it("ignores null property details and falls back to the reservation id", () => {
    expect(buildPropertyContext(null)).toBeNull();
    expect(buildReservationContext(null)).toBeNull();
    expect(buildReservationContext({ id: "res-1" })).toBe(
      "Reservation: res-1",
    );
  });

  it("instructs the agent to stay in the native thread", () => {
    const context = buildRepullAiContext({
      channel: "AIRBNB",
      propertyContext: "Property: Casa Atlas",
      reservationContext: null,
    });

    expect(context).toContain("Guest conversation on Airbnb");
    expect(context).toContain("Airbnb strips them");
    expect(context).toContain("Property: Casa Atlas");
  });
});
