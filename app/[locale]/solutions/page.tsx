import type { Metadata } from "next";

import { HeaderAuth } from "@/components/marketing/HeaderAuth";
import { MarketingFooter } from "@/components/marketing/MarketingFooter";
import { MarketingHeader } from "@/components/marketing/MarketingHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { Link } from "@/i18n/routing";
import type { Locale } from "@/i18n/config";
import { BRAND_NAME } from "@/lib/constants/brand";
import { SOLUTIONS_HUB } from "@/lib/seo/content/hubs";
import { SOLUTIONS } from "@/lib/seo/content/solutions";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

const container = "mx-auto w-full max-w-[1200px] px-6";

export function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Metadata {
  const copy = SOLUTIONS_HUB[locale as Locale];
  return pageMetadata({
    locale,
    path: "/solutions",
    title: copy.title,
    description: copy.description,
  });
}

export default function SolutionsHubPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  const copy = SOLUTIONS_HUB[locale as Locale];

  return (
    <main className="min-h-dvh bg-canvas text-ink">
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: BRAND_NAME, path: "/" },
          { name: copy.h1, path: "/solutions" },
        ])}
      />
      <MarketingHeader>
        <HeaderAuth />
      </MarketingHeader>

      <div className={[container, "py-section"].join(" ")}>
        <h1 className="max-w-[26ch] font-display text-display-xl tracking-tighter text-balance text-ink md:text-display-mega">
          {copy.h1}
        </h1>
        <p className="mt-6 max-w-[62ch] text-body-md leading-relaxed text-body text-pretty">
          {copy.intro}
        </p>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {SOLUTIONS.map((solution) => {
            const item = solution.copy[locale as Locale];
            return (
              <article
                key={solution.slug}
                className="rounded-xl border border-hairline bg-surface-card p-6"
              >
                <h2 className="font-display text-display-sm tracking-tight text-ink">
                  <Link
                    href={`/solutions/${solution.slug}`}
                    className="underline-offset-4 hover:text-muted hover:underline"
                  >
                    {item.h1}
                  </Link>
                </h2>
                <p className="mt-3 text-body-sm leading-relaxed text-body text-pretty">
                  {item.intro}
                </p>
              </article>
            );
          })}
        </div>
      </div>

      <MarketingFooter />
    </main>
  );
}
