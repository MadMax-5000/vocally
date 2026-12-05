import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

import { BlogLayout } from "@/components/marketing/blog/BlogLayout";
import { BlogShare } from "@/components/marketing/blog/BlogShare";
import { BlogTableOfContents } from "@/components/marketing/blog/BlogTableOfContents";
import { ScrollProgress } from "@/components/marketing/blog/ScrollProgress";
import { JsonLd } from "@/components/seo/JsonLd";
import { locales, type Locale } from "@/i18n/config";
import { BRAND_NAME } from "@/lib/constants/brand";
import { BLOG_POSTS, formatBlogDate, getBlogPost, readingMinutes } from "@/lib/seo/content/blog";
import { blogPostingJsonLd, breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import { Link } from "@/i18n/routing";

const container = "mx-auto w-full max-w-[1200px] px-6";
const body = "text-[17px] leading-[28px] tracking-[-0.17px] text-white text-pretty";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    BLOG_POSTS.map((post) => ({ locale, slug: post.slug })),
  );
}

export async function generateMetadata({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}): Promise<Metadata> {
  const post = getBlogPost(slug);
  if (!post) return {};
  const copy = post.copy[locale as Locale];
  if (!copy) return {};
  return pageMetadata({
    locale,
    path: `/blog/${slug}`,
    title: copy.title,
    description: copy.description,
    article: {
      publishedTime: post.published,
      modifiedTime: post.updated,
      tags: copy.tags,
    },
  });
}

export default async function BlogPostPage({
  params: { locale, slug },
}: {
  params: { locale: string; slug: string };
}) {
  const post = getBlogPost(slug);
  if (!post) notFound();
  const copy = post.copy[locale as Locale];
  if (!copy) notFound();

  const t = await getTranslations("blog");
  const path = `/blog/${slug}`;

  return (
    <BlogLayout>
      <ScrollProgress />

      <JsonLd
        data={[
          breadcrumbJsonLd(locale, [
            { name: BRAND_NAME, path: "/" },
            { name: t("navBlog"), path: "/blog" },
            { name: copy.h1, path },
          ]),
          blogPostingJsonLd({
            locale,
            path,
            headline: copy.title,
            description: copy.description,
            published: post.published,
            updated: post.updated,
            tags: copy.tags,
          }),
          ...(copy.faq?.length ? [faqPageJsonLd(copy.faq)] : []),
        ]}
      />

      <div className={container}>
        <header className="mx-auto max-w-[860px] pt-16 text-center md:pt-24">
          <p className="font-inter text-[15px] leading-6 text-white/45">
            <time dateTime={post.published}>{formatBlogDate(post.published, locale)}</time>
            <span className="ml-4 text-white/70">{copy.tags[0]}</span>
          </p>
          <h1 className="mx-auto mt-5 max-w-[18ch] font-display text-[40px] leading-[1.1] tracking-[-0.02em] text-balance text-white md:text-[64px]">
            {copy.h1}
          </h1>
        </header>

        <div className="mt-14 grid gap-10 pb-24 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
          <BlogTableOfContents
            sections={copy.sections.map(({ id, h2 }) => ({ id, h2 }))}
            label={t("onThisPage")}
          />

          <article className="min-w-0 max-w-[680px]">
            <div className="flex items-center justify-between border-y border-white/10 py-3">
              <span className="font-inter text-[14px] text-white/60">
                {t("minRead", { minutes: readingMinutes(copy) })}
              </span>
              <BlogShare />
            </div>

            <p className={`mt-10 ${body}`}>{copy.intro}</p>

            <div className="mt-12 space-y-12">
              {copy.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-16">
                  <h2 className="font-display text-display-md tracking-tight text-white">
                    {section.h2}
                  </h2>
                  <div className="mt-4 space-y-4">
                    {section.body.map((paragraph) => (
                      <p key={paragraph} className={body}>
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  {section.items ? (
                    <ul className="mt-4 list-disc space-y-2 ps-5">
                      {section.items.map((item) => (
                        <li key={item} className={body}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}
            </div>

            <aside
              aria-label={t("takeaway")}
              className="mt-14 border-t border-white/10 pt-8"
            >
              <p className="font-inter text-[13px] uppercase tracking-[0.14em] text-white/45">
                {t("takeaway")}
              </p>
              <p className="mt-3 font-display text-[22px] leading-[1.4] tracking-tight text-white text-pretty">
                {copy.takeaway}
              </p>
            </aside>

            {copy.faq?.length ? (
              <section className="mt-14 border-t border-white/10 pt-10">
                <h2 className="font-display text-display-sm tracking-tight text-white">
                  {t("faqTitle")}
                </h2>
                <div className="mt-6 space-y-6">
                  {copy.faq.map((item) => (
                    <section key={item.q}>
                      <h3 className={`text-[19px] font-medium text-white`}>{item.q}</h3>
                      <p className="mt-2 text-white/70">{item.a}</p>
                    </section>
                  ))}
                </div>
              </section>
            ) : null}

            {copy.links.length ? (
              <section className="mt-14 border-t border-white/10 pt-10">
                <h2 className="font-display text-display-sm tracking-tight text-white">
                  {t("furtherReading")}
                </h2>
                <ul className="mt-5 space-y-3">
                  {copy.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-[17px] text-white underline-offset-4 hover:text-white/70 hover:underline"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </article>
        </div>
      </div>
    </BlogLayout>
  );
}
