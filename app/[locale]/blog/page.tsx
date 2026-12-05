import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { BlogIndex, type BlogCard } from "@/components/marketing/blog/BlogIndex";
import { BlogLayout } from "@/components/marketing/blog/BlogLayout";
import { JsonLd } from "@/components/seo/JsonLd";
import type { Locale } from "@/i18n/config";
import { blogGradientConfig } from "@/lib/blog/gradient";
import { BLOG_HUB, BLOG_POSTS, formatBlogDate } from "@/lib/seo/content/blog";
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
  const posts = BLOG_POSTS.map((post) => {
    const postCopy = post.copy[locale as Locale];
    return {
      post,
      copy: postCopy,
      path: `/blog/${post.slug}`,
    };
  }).sort((a, b) => b.post.published.localeCompare(a.post.published));

  const cards: BlogCard[] = posts.map(({ post, copy: postCopy }) => ({
    slug: post.slug,
    title: postCopy.title,
    published: post.published,
    date: formatBlogDate(post.published, locale),
    category: postCopy.tags[0],
    config: blogGradientConfig(post.slug),
  }));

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
          <h1 className="max-w-[20ch] font-inter text-[44px] font-medium leading-[1.05] tracking-[-0.02em] text-balance text-white md:text-[56px]">
            {copy.h1}
          </h1>
          <div className="mt-10">
            <BlogIndex posts={cards} allLabel={t("all")} />
          </div>
        </section>
      </div>
    </BlogLayout>
  );
}
