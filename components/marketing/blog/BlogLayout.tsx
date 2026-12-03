import { getTranslations } from "next-intl/server";

import { AnselioLogo } from "@/components/brand/AnselioLogo";
import { Link } from "@/i18n/routing";

const container = "mx-auto w-full max-w-[1200px] px-6";

/**
 * Dark shell for the blog. The rest of the marketing site is light on purpose; the blog
 * is an editorial surface with its own identity, so it inverts the canvas and keeps the
 * type and accent tokens from DESIGN.md.
 */
export async function BlogLayout({ children }: { children: React.ReactNode }) {
  const t = await getTranslations("blog");

  return (
    <div className="min-h-dvh bg-ink text-white">
      <header className={container}>
        <div className="flex items-center justify-between gap-6 py-6">
          <AnselioLogo variant="white" size="md" href="/" />

          <nav aria-label="Blog navigation" className="hidden items-center gap-7 md:flex">
            <Link href="/blog" className="text-body-sm text-white/70 transition-colors hover:text-white">
              {t("navBlog")}
            </Link>
            <Link
              href="/solutions"
              className="text-body-sm text-white/70 transition-colors hover:text-white"
            >
              {t("navSolutions")}
            </Link>
            <Link
              href="/pricing"
              className="text-body-sm text-white/70 transition-colors hover:text-white"
            >
              {t("navPricing")}
            </Link>
          </nav>

          <Link
            href="/sign-up"
            className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-button text-on-primary transition-colors hover:bg-primary-active"
          >
            {t("startFree")}
          </Link>
        </div>
      </header>

      {children}

      <footer className="mt-24 border-t border-white/10">
        <div
          className={[
            container,
            "flex flex-col gap-6 py-10 text-body-sm text-white/45 md:flex-row md:items-center md:justify-between",
          ].join(" ")}
        >
          <p>{t("rights", { year: new Date().getFullYear() })}</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy" className="transition-colors hover:text-white">
              {t("privacy")}
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              {t("terms")}
            </Link>
            <Link href="/contact" className="transition-colors hover:text-white">
              {t("contact")}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
