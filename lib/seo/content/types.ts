import type { Locale } from "@/i18n/config";

export type FaqItem = { q: string; a: string };

export type ComparisonRow = { label: string; anselio: string; other: string };

export type ComparisonCopy = {
  title: string;
  description: string;
  h1: string;
  intro: string;
  rows: ComparisonRow[];
  chooseOther: string[];
  chooseAnselio: string[];
  faq: FaqItem[];
};

export type Comparison = {
  slug: string;
  competitor: string;
  /** ISO date the public claims were checked against the vendor's site. */
  updated: string;
  copy: Record<Locale, ComparisonCopy>;
};

export type SolutionSection = { h2: string; body?: string; items?: string[] };

export type SolutionTable = {
  caption: string;
  /** Column headers, Anselio first. */
  columns: [string, string];
  rows: ComparisonRow[];
};

export type SolutionCopy = {
  title: string;
  description: string;
  h1: string;
  intro: string;
  table?: SolutionTable;
  sections: SolutionSection[];
  faq: FaqItem[];
};

export type Solution = {
  slug: string;
  copy: Record<Locale, SolutionCopy>;
};

export type HubCopy = {
  title: string;
  description: string;
  h1: string;
  intro: string;
};

export type BlogSection = {
  /** Anchor id. Kept in English and identical across locales so deep links survive. */
  id: string;
  h2: string;
  body: string[];
  items?: string[];
};

export type BlogPostCopy = {
  title: string;
  description: string;
  h1: string;
  intro: string;
  tags: string[];
  sections: BlogSection[];
  takeaway: string;
  faq?: FaqItem[];
  links: { href: string; label: string }[];
};

export type BlogPost = {
  slug: string;
  /** ISO dates, used for BlogPosting markup and the sitemap. */
  published: string;
  updated: string;
  copy: Record<Locale, BlogPostCopy>;
};
