import { describe, expect, it } from "vitest";

import { formatWhatsappDisplay } from "@/lib/deploy/whatsapp-config";

describe("whatsapp-config", () => {
  it("formats display without whatsapp prefix", () => {
    expect(formatWhatsappDisplay("whatsapp:+14155238886")).toBe("+14155238886");
    expect(formatWhatsappDisplay("+14155238886")).toBe("+14155238886");
  });
});
