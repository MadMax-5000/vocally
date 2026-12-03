import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

import { SeoArticle } from "@/components/marketing/seo/SeoArticle";
import { JsonLd } from "@/components/seo/JsonLd";
import { locales, type Locale } from "@/i18n/config";
import { BRAND_NAME } from "@/lib/constants/brand";
import { COMPARISONS, getComparison } from "@/lib/seo/content/comparisons";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    COMPARISONS.map((comparison) => ({ locale, slug: comparison.slug })),
  );
}

export async function generateMetadata({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}): Promise<Metadata> {
  const comparison = getComparison(slug);
  if (!comparison) return {};
  const copy = comparison.copy[locale as Locale];
  if (!copy) return {};
  return pageMetadata({
    locale,
    path: `/compare/${slug}`,
    title: copy.title,
    description: copy.description,
  });
}

export default async function ComparisonPage({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}) {
  const comparison = getComparison(slug);
  if (!comparison) notFound();
  const copy = comparison.copy[locale as Locale];
  if (!copy) notFound();

  const t = await getTranslations("seoPages");
  const related = COMPARISONS.filter((item) => item.slug !== slug)
    .slice(0, 3)
    .map((item) => ({
      href: `/compare/${item.slug}`,
      label: item.copy[locale as Locale].h1,
    }));

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(locale, [
            { name: BRAND_NAME, path: "/" },
            { name: t("allComparisons"), path: "/compare" },
            { name: copy.h1, path: `/compare/${slug}` },
          ]),
          faqPageJsonLd(copy.faq),
        ]}
      />
      <SeoArticle
        eyebrow={t("eyebrowComparison")}
        title={copy.h1}
        intro={copy.intro}
        reviewed={comparison.updated}
        table={{
          caption: copy.title,
          anselio: BRAND_NAME,
          other: comparison.competitor,
          rows: copy.rows,
        }}
        sections={[
          {
            h2: t("chooseOtherTitle", { name: comparison.competitor }),
            items: copy.chooseOther,
          },
          {
            h2: t("chooseAnselioTitle"),
            items: copy.chooseAnselio,
          },
        ]}
        faq={copy.faq}
        related={related}
      />
    </>
  );
}
