import type { MetadataRoute } from "next";

import { locales } from "@/i18n/config";
import { BRAND_URL } from "@/lib/constants/brand";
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
  const lastModified = new Date();
  const paths = [...PUBLIC_SITEMAP_PATHS, ...CONTENT_PATHS];

  return locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${BRAND_URL}${localizedPath(locale, path)}`,
      lastModified,
      alternates: {
        languages: absoluteLanguageAlternates(path),
      },
    })),
  );
}
