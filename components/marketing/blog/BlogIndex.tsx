"use client";

import { useState } from "react";
import { Hazeglow, type GradientConfig } from "hazeglow";

import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export type BlogCard = {
  slug: string;
  title: string;
  published: string;
  date: string;
  category: string;
  config: GradientConfig;
};

export function BlogIndex({ posts, allLabel }: { posts: BlogCard[]; allLabel: string }) {
  const categories = [...new Set(posts.map((post) => post.category))];
  const [active, setActive] = useState("");
  const shown = active ? posts.filter((post) => post.category === active) : posts;

  return (
    <div>
      <div role="group" aria-label={allLabel} className="flex flex-wrap gap-x-6 gap-y-2">
        {["", ...categories].map((category) => (
          <button
            key={category || "all"}
            type="button"
            onClick={() => setActive(category)}
            aria-pressed={active === category}
            className={cn(
              "font-inter text-[15px] transition-colors",
              active === category ? "text-white" : "text-white/50 hover:text-white/80",
            )}
          >
            {category || allLabel}
          </button>
        ))}
      </div>

      <ul className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`} className="group block">
              <div className="relative aspect-square overflow-hidden rounded-md bg-[#101522] transition-opacity group-hover:opacity-90">
                <Hazeglow config={post.config} />
              </div>
              <h2 className="mt-4 font-inter text-[17px] font-semibold leading-[24px] tracking-[-0.17px] text-white">
                {post.title}
              </h2>
              <p className="mt-2 flex flex-wrap items-center gap-x-3 font-inter text-[13px] leading-5 text-white/40">
                <span className="text-white/70">{post.category}</span>
                <time dateTime={post.published}>{post.date}</time>
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
