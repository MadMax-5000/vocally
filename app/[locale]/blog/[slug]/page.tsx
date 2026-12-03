import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

import { BlogLayout } from "@/components/marketing/blog/BlogLayout";
import { BlogTableOfContents } from "@/components/marketing/blog/BlogTableOfContents";
import { ScrollProgress } from "@/components/marketing/blog/ScrollProgress";
import { JsonLd } from "@/components/seo/JsonLd";
import { Link } from "@/i18n/routing";
import { locales, type Locale } from "@/i18n/config";
import { BRAND_NAME } from "@/lib/constants/brand";
import { BLOG_POSTS, formatBlogDate, getBlogPost, readingMinutes } from "@/lib/seo/content/blog";
import { blogPostingJsonLd, breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

const container = "mx-auto w-full max-w-[1200px] px-6";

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
  const related = BLOG_POSTS.filter((item) => item.slug !== slug).slice(0, 2);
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
        ]}
      />

      <div className={container}>
        <div className="grid gap-10 pb-10 pt-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
          <BlogTableOfContents
            sections={copy.sections.map(({ id, h2 }) => ({ id, h2 }))}
            label={t("onThisPage")}
          />

          <article className="min-w-0 max-w-[760px]">
            <Link
              href="/blog"
              className="text-body-sm text-white/45 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              {t("backToBlog")}
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-body-sm text-white/40">
              <time dateTime={post.published}>{formatBlogDate(post.published, locale)}</time>
              <span aria-hidden>·</span>
              <span className="text-primary/80">{copy.tags.join(" · ")}</span>
              <span aria-hidden>·</span>
              <span>{t("minRead", { minutes: readingMinutes(copy) })}</span>
            </div>

            <h1 className="mt-6 max-w-[24ch] font-display text-display-xl tracking-tighter text-balance text-white md:text-display-mega">
              {copy.h1}
            </h1>
            <p className="mt-6 max-w-[62ch] text-[17px] leading-[1.7] text-white/60 text-pretty">
              {copy.intro}
            </p>

            <div className="relative mt-10 aspect-[16/8] overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]">
              <div
                aria-hidden
                className="absolute inset-0 opacity-[0.14]"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
                  backgroundSize: "48px 48px",
                }}
              />
              <div
                aria-hidden
                className="absolute -right-16 -top-24 size-[320px] rounded-full bg-primary/25 blur-[90px]"
              />
              <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-9">
                <p className="text-caption-uppercase text-primary">{copy.tags[0]}</p>
                <p className="max-w-[30ch] font-display text-display-sm tracking-tight text-white/80 md:text-display-lg">
                  {copy.h1}
                </p>
              </div>
            </div>

            <div className="mt-14 space-y-12">
              {copy.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-16">
                  <h2 className="font-display text-display-md tracking-tight text-white">
                    {section.h2}
                  </h2>
                  <div className="mt-4 space-y-4">
                    {section.body.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-[17px] leading-[1.75] text-white/65 text-pretty"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  {section.items ? (
                    <ul className="mt-5 space-y-2.5">
                      {section.items.map((item) => (
                        <li key={item} className="flex gap-3 text-[16px] leading-relaxed text-white/65">
                          <span aria-hidden className="mt-2.5 size-1 shrink-0 rounded-full bg-primary" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}
            </div>

            <aside className="mt-14 border-s-2 border-primary bg-white/[0.03] p-6">
              <p className="text-caption-uppercase text-primary">{t("takeaway")}</p>
              <p className="mt-3 font-display text-display-sm tracking-tight text-white">
                {copy.takeaway}
              </p>
            </aside>

            <div className="mt-12">
              <p className="text-caption-uppercase text-white/40">{t("furtherReading")}</p>
              <ul className="mt-4 flex flex-wrap gap-3">
                {copy.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex rounded-full border border-white/15 px-4 py-2 text-body-sm text-white/70 transition-colors hover:border-primary hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-16 rounded-xl border border-white/10 p-8">
              <h2 className="max-w-[28ch] font-display text-display-md tracking-tight text-white">
                {t("ctaTitle")}
              </h2>
              <p className="mt-3 max-w-[56ch] text-body-md leading-relaxed text-white/55">
                {t("ctaBody")}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-5">
                <Link
                  href="/sign-up"
                  className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-button text-on-primary transition-colors hover:bg-primary-active"
                >
                  {t("ctaPrimary")}
                </Link>
                <Link
                  href="/pricing"
                  className="text-button text-white/70 underline-offset-4 transition-colors hover:text-white hover:underline"
                >
                  {t("ctaSecondary")}
                </Link>
              </div>
            </div>

            <section className="mt-16">
              <h2 className="text-caption-uppercase text-white/40">{t("relatedTitle")}</h2>
              <ul className="mt-5 border-t border-white/10">
                {related.map((item) => {
                  const itemCopy = item.copy[locale as Locale];
                  return (
                    <li key={item.slug} className="border-b border-white/10">
                      <Link
                        href={`/blog/${item.slug}`}
                        className="group flex items-baseline justify-between gap-6 py-5"
                      >
                        <span className="font-display text-display-sm tracking-tight text-white transition-colors group-hover:text-primary">
                          {itemCopy.title}
                        </span>
                        <span aria-hidden className="text-primary">
                          ↗
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          </article>
        </div>
      </div>
    </BlogLayout>
  );
}
