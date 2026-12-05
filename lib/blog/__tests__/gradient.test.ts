import { describe, expect, it } from "vitest";

import { blogGradientConfig } from "../gradient";

function hue(hex: string): number | null {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  if (delta === 0 || delta / max < 0.2) return null; // neutral grey, not a hue
  const raw =
    max === r ? ((g - b) / delta) % 6 : max === g ? (b - r) / delta + 2 : (r - g) / delta + 4;
  return (raw * 60 + 360) % 360;
}

describe("blogGradientConfig", () => {
  it("is stable for the same slug", () => {
    expect(blogGradientConfig("whatsapp-or-phone-first-ai-channel")).toEqual(
      blogGradientConfig("whatsapp-or-phone-first-ai-channel"),
    );
  });

  it("gives each post its own mesh", () => {
    const configs = [
      "darija-arabic-french-english-ai-agent",
      "whatsapp-or-phone-first-ai-channel",
      "ai-customer-service-morocco-checklist",
    ].map(blogGradientConfig);
    expect(new Set(configs.map((config) => config.seed)).size).toBe(configs.length);
    expect(new Set(configs.map((config) => JSON.stringify(config.mesh))).size).toBe(
      configs.length,
    );
  });

  it("keeps the glass mesh look", () => {
    const config = blogGradientConfig("darija-arabic-french-english-ai-agent");
    expect(config.shape).toBe("mesh");
    expect(config.effect).toBe("glass");
    expect(config.mesh).toHaveLength(7);
    expect(config.palette).toHaveLength(5);
  });

  it("stays off the brand orange", () => {
    const colors = Array.from({ length: 50 }, (_, index) => blogGradientConfig(`post-${index}`))
      .flatMap((config) => [...config.palette, ...config.mesh.map(([, , color]) => color)]);
    for (const color of colors) {
      const value = hue(color);
      expect(value === null || value < 20 || value > 50).toBe(true);
    }
  });
});
