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

export type SolutionCopy = {
  title: string;
  description: string;
  h1: string;
  intro: string;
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
