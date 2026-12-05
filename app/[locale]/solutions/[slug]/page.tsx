import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

import { SeoArticle } from "@/components/marketing/seo/SeoArticle";
import { JsonLd } from "@/components/seo/JsonLd";
import { locales, type Locale } from "@/i18n/config";
import { BRAND_NAME } from "@/lib/constants/brand";
import { SOLUTIONS, getSolution } from "@/lib/seo/content/solutions";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    SOLUTIONS.map((solution) => ({ locale, slug: solution.slug })),
  );
}

export async function generateMetadata({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}): Promise<Metadata> {
  const solution = getSolution(slug);
  if (!solution) return {};
  const copy = solution.copy[locale as Locale];
  if (!copy) return {};
  return pageMetadata({
    locale,
    path: `/solutions/${slug}`,
    title: copy.title,
    description: copy.description,
  });
}

export default async function SolutionPage({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}) {
  const solution = getSolution(slug);
  if (!solution) notFound();
  const copy = solution.copy[locale as Locale];
  if (!copy) notFound();

  const t = await getTranslations("seoPages");
  const related = SOLUTIONS.filter((item) => item.slug !== slug)
    .slice(0, 3)
    .map((item) => ({
      href: `/solutions/${item.slug}`,
      label: item.copy[locale as Locale].h1,
    }));

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(locale, [
            { name: BRAND_NAME, path: "/" },
            { name: t("allSolutions"), path: "/solutions" },
            { name: copy.h1, path: `/solutions/${slug}` },
          ]),
          faqPageJsonLd(copy.faq),
        ]}
      />
      <SeoArticle
        eyebrow={t("eyebrowSolution")}
        title={copy.h1}
        intro={copy.intro}
        table={
          copy.table
            ? {
                caption: copy.table.caption,
                anselio: copy.table.columns[0],
                other: copy.table.columns[1],
                rows: copy.table.rows,
              }
            : undefined
        }
        sections={copy.sections}
        faq={copy.faq}
        related={related}
      />
    </>
  );
}
