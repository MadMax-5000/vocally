import { describe, expect, it } from "vitest";

import { locales } from "@/i18n/config";
import { COMPARISONS } from "@/lib/seo/content/comparisons";
import { SOLUTIONS } from "@/lib/seo/content/solutions";

const pages = [...COMPARISONS, ...SOLUTIONS];

describe("SEO content", () => {
  it("ships a complete copy block for every locale", () => {
    for (const page of pages) {
      for (const locale of locales) {
        const copy = page.copy[locale];
        expect(copy, `${page.slug} is missing ${locale}`).toBeTruthy();
        expect(copy.title.length).toBeGreaterThan(20);
        expect(copy.description.length).toBeGreaterThan(60);
        expect(copy.h1.length).toBeGreaterThan(10);
        expect(copy.faq.length).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it("keeps slugs unique inside each section", () => {
    for (const group of [COMPARISONS, SOLUTIONS]) {
      const slugs = group.map((page) => page.slug);
      expect(new Set(slugs).size).toBe(slugs.length);
    }
  });

  it("keeps titles short enough not to be cut in search results", () => {
    for (const page of pages) {
      for (const locale of locales) {
        // The layout appends " | Anselio" (10 chars).
        expect(page.copy[locale].title.length).toBeLessThanOrEqual(70);
      }
    }
  });
});
