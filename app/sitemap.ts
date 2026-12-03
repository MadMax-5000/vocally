import type { MetadataRoute } from "next";

import { locales } from "@/i18n/config";
import { BRAND_URL } from "@/lib/constants/brand";
import { BLOG_POSTS } from "@/lib/seo/content/blog";
import { COMPARISONS } from "@/lib/seo/content/comparisons";
import { SOLUTIONS } from "@/lib/seo/content/solutions";
import {
  PUBLIC_SITEMAP_PATHS,
  absoluteLanguageAlternates,
  localizedPath,
} from "@/lib/seo/metadata";

const CONTENT_PATHS = [
  "/solutions",
  ...SOLUTIONS.map((solution) => `/solutions/${solution.slug}`),
  ...COMPARISONS.map((comparison) => `/compare/${comparison.slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries = [
    ...PUBLIC_SITEMAP_PATHS.map((path) => ({ path, lastModified: now })),
    ...CONTENT_PATHS.map((path) => ({ path, lastModified: now })),
    ...BLOG_POSTS.map((post) => ({
      path: `/blog/${post.slug}`,
      lastModified: new Date(post.updated),
    })),
  ];

  return locales.flatMap((locale) =>
    entries.map((entry) => ({
      url: `${BRAND_URL}${localizedPath(locale, entry.path)}`,
      lastModified: entry.lastModified,
      alternates: {
        languages: absoluteLanguageAlternates(entry.path),
      },
    })),
  );
}
