import { describe, expect, it } from "vitest";

import { locales } from "@/i18n/config";
import { BLOG_POSTS } from "@/lib/seo/content/blog";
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

describe("Blog content", () => {
  it("ships every locale and keeps titles in search-result range", () => {
    for (const post of BLOG_POSTS) {
      for (const locale of locales) {
        const copy = post.copy[locale];
        expect(copy, `${post.slug} is missing ${locale}`).toBeTruthy();
        expect(copy.title.length).toBeGreaterThan(20);
        expect(copy.title.length).toBeLessThanOrEqual(70);
        expect(copy.description.length).toBeGreaterThan(60);
        expect(copy.sections.length).toBeGreaterThanOrEqual(4);
      }
    }
  });

  it("keeps slugs unique and dates valid", () => {
    const slugs = BLOG_POSTS.map((post) => post.slug);
    expect(new Set(slugs).size).toBe(slugs.length);

    for (const post of BLOG_POSTS) {
      expect(Number.isNaN(Date.parse(post.published))).toBe(false);
      expect(Number.isNaN(Date.parse(post.updated))).toBe(false);
      expect(post.updated >= post.published).toBe(true);
    }
  });

  it("uses the same section anchors in every language", () => {
    for (const post of BLOG_POSTS) {
      const ids = post.copy[locales[0]].sections.map((section) => section.id);
      expect(new Set(ids).size).toBe(ids.length);
      for (const locale of locales) {
        expect(post.copy[locale].sections.map((section) => section.id)).toEqual(ids);
      }
    }
  });
});
