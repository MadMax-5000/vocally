import { describe, expect, it } from "vitest";

import { blogGradient } from "../gradient";

describe("blogGradient", () => {
  it("is stable for the same slug", () => {
    expect(blogGradient("whatsapp-or-phone-first-ai-channel")).toBe(
      blogGradient("whatsapp-or-phone-first-ai-channel"),
    );
  });

  it("differs between posts", () => {
    const slugs = [
      "darija-arabic-french-english-ai-agent",
      "whatsapp-or-phone-first-ai-channel",
      "ai-customer-service-morocco-checklist",
    ];
    const gradients = slugs.map(blogGradient);
    expect(new Set(gradients).size).toBe(slugs.length);
  });

  it("stays off the brand orange", () => {
    for (let index = 0; index < 200; index += 1) {
      const css = blogGradient(`post-${index}`);
      expect(css).not.toMatch(/#ff5a36|orange/i);
    }
  });
});
