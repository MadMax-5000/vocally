import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { BlogLayout } from "@/components/marketing/blog/BlogLayout";
import { JsonLd } from "@/components/seo/JsonLd";
import { Link } from "@/i18n/routing";
import type { Locale } from "@/i18n/config";
import { BLOG_HUB, BLOG_POSTS, formatBlogDate, readingMinutes } from "@/lib/seo/content/blog";
import { blogJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

const container = "mx-auto w-full max-w-[1200px] px-6";

export function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Metadata {
  const copy = BLOG_HUB[locale as Locale];
  return pageMetadata({
    locale,
    path: "/blog",
    title: copy.title,
    description: copy.description,
  });
}

export default async function BlogIndexPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  const t = await getTranslations("blog");
  const copy = BLOG_HUB[locale as Locale];
  const posts = BLOG_POSTS.map((post) => ({
    post,
    copy: post.copy[locale as Locale],
    path: `/blog/${post.slug}`,
  })).sort((a, b) => b.post.published.localeCompare(a.post.published));

  return (
    <BlogLayout>
      <JsonLd
        data={blogJsonLd({
          locale,
          name: copy.h1,
          description: copy.description,
          posts: posts.map(({ post, copy: postCopy, path }) => ({
            path,
            title: postCopy.title,
            description: postCopy.description,
            published: post.published,
          })),
        })}
      />

      <div className={container}>
        <section className="pt-14 md:pt-20">
          <p className="text-caption-uppercase text-primary">{t("eyebrow")}</p>
          <h1 className="mt-4 max-w-[22ch] font-display text-display-xl tracking-tighter text-balance text-white md:text-display-mega">
            {copy.h1}
          </h1>
          <p className="mt-6 max-w-[62ch] text-body-md leading-relaxed text-white/55 text-pretty">
            {copy.intro}
          </p>
        </section>

        <section className="mt-14 border-t border-white/10">
          {posts.map(({ post, copy: postCopy, path }) => (
            <article
              key={post.slug}
              className="group grid gap-4 border-b border-white/10 py-8 md:grid-cols-[190px_minmax(0,1fr)] md:gap-12"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-body-sm text-white/40 md:block md:space-y-2">
                <time dateTime={post.published}>{formatBlogDate(post.published, locale)}</time>
                <p className="text-primary/80">{postCopy.tags.join(" · ")}</p>
              </div>
              <div>
                <h2 className="font-display text-display-md tracking-tight text-white md:text-display-lg">
                  <Link
                    href={path}
                    className="underline-offset-4 transition-colors group-hover:text-primary"
                  >
                    {postCopy.title}
                  </Link>
                </h2>
                <p className="mt-3 max-w-[66ch] text-body-md leading-relaxed text-white/55 text-pretty">
                  {postCopy.intro}
                </p>
                <p className="mt-4 text-body-sm text-white/35">
                  {t("minRead", { minutes: readingMinutes(postCopy) })}
                </p>
              </div>
            </article>
          ))}
        </section>

        <section className="mt-16 rounded-2xl border border-white/10 bg-white/[0.02] p-8 md:mt-20 md:p-12">
          <h2 className="max-w-[30ch] font-display text-display-md tracking-tight text-white md:text-display-lg">
            {t("ctaTitle")}
          </h2>
          <p className="mt-4 max-w-[56ch] text-body-md leading-relaxed text-white/55">
            {t("ctaBody")}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-5">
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
        </section>
      </div>
    </BlogLayout>
  );
}
