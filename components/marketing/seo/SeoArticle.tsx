import { getTranslations } from "next-intl/server";

import { HeaderAuth } from "@/components/marketing/HeaderAuth";
import { MarketingFooter } from "@/components/marketing/MarketingFooter";
import { MarketingHeader } from "@/components/marketing/MarketingHeader";
import { Link } from "@/i18n/routing";

import type { FaqItem, SolutionSection } from "@/lib/seo/content/types";

const container = "mx-auto w-full max-w-[1200px] px-6";

export type SeoTable = {
  caption: string;
  anselio: string;
  other: string;
  rows: { label: string; anselio: string; other: string }[];
};

type SeoArticleProps = {
  eyebrow: string;
  title: string;
  intro: string;
  table?: SeoTable;
  sections: SolutionSection[];
  faq: FaqItem[];
  related: { href: string; label: string }[];
  reviewed?: string;
};

/**
 * Shared layout for the comparison and use-case pages. One component because the two
 * page types differ only in whether they carry a side-by-side table.
 */
export async function SeoArticle({
  eyebrow,
  title,
  intro,
  table,
  sections,
  faq,
  related,
  reviewed,
}: SeoArticleProps) {
  const t = await getTranslations("seoPages");

  return (
    <main className="min-h-dvh bg-canvas text-ink">
      <MarketingHeader>
        <HeaderAuth />
      </MarketingHeader>

      <div className={[container, "py-section"].join(" ")}>
        <p className="text-caption-uppercase text-muted">{eyebrow}</p>
        <h1 className="mt-4 max-w-[26ch] font-display text-display-xl tracking-tighter text-balance text-ink md:text-display-mega">
          {title}
        </h1>
        <p className="mt-6 max-w-[62ch] text-body-md leading-relaxed text-body text-pretty">
          {intro}
        </p>
        {reviewed ? (
          <p className="mt-4 text-body-sm text-muted">{t("reviewed", { date: reviewed })}</p>
        ) : null}

        {table ? (
          <div className="mt-14 overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-start">
              <caption className="sr-only">{table.caption}</caption>
              <thead>
                <tr className="border-b border-hairline-strong">
                  <th scope="col" className="pb-4 pe-6 text-start text-caption-uppercase text-muted">
                    {t("tableCriteria")}
                  </th>
                  <th scope="col" className="pb-4 pe-6 text-start text-caption-uppercase text-ink">
                    {table.anselio}
                  </th>
                  <th scope="col" className="pb-4 text-start text-caption-uppercase text-muted">
                    {table.other}
                  </th>
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row) => (
                  <tr key={row.label} className="border-b border-hairline align-top">
                    <th scope="row" className="w-[22%] py-5 pe-6 text-start text-title-sm text-ink">
                      {row.label}
                    </th>
                    <td className="w-[39%] py-5 pe-6 text-body-sm leading-relaxed text-body">
                      {row.anselio}
                    </td>
                    <td className="w-[39%] py-5 text-body-sm leading-relaxed text-muted">
                      {row.other}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}

        <div className="mt-14 max-w-[75ch] space-y-10">
          {sections.map((section) => (
            <section key={section.h2}>
              <h2 className="font-display text-display-sm tracking-tight text-ink">
                {section.h2}
              </h2>
              {section.body ? (
                <p className="mt-3 text-body-md leading-relaxed text-body text-pretty">
                  {section.body}
                </p>
              ) : null}
              {section.items ? (
                <ul className="mt-5 space-y-3">
                  {section.items.map((item) => (
                    <li key={item} className="flex gap-3 text-body-sm leading-relaxed text-body">
                      <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-muted" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        {faq.length > 0 ? (
          <section className="mt-16 max-w-[75ch]">
            <h2 className="font-display text-display-sm tracking-tight text-ink">
              {t("faqTitle")}
            </h2>
            <div className="mt-6 space-y-6">
              {faq.map((item) => (
                <section key={item.q}>
                  <h3 className="text-title-sm text-ink">{item.q}</h3>
                  <p className="mt-2 text-body-sm leading-relaxed text-body">{item.a}</p>
                </section>
              ))}
            </div>
          </section>
        ) : null}

        {related.length > 0 ? (
          <section className="mt-16 max-w-[75ch]">
            <h2 className="font-display text-display-sm tracking-tight text-ink">
              {t("relatedTitle")}
            </h2>
            <ul className="mt-5 space-y-3">
              {related.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-body-md text-ink underline-offset-4 hover:text-muted hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <div className="mt-14 flex flex-wrap items-center gap-4">
          <Link
            href="/sign-up"
            className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-button text-on-primary transition-colors hover:bg-primary-active"
          >
            {t("ctaPrimary")}
          </Link>
          <Link
            href="/pricing"
            className="text-button text-ink underline-offset-4 transition-colors hover:text-muted hover:underline"
          >
            {t("ctaSecondary")}
          </Link>
        </div>
      </div>

      <MarketingFooter />
    </main>
  );
}
