import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/routing";

import { DotMatrixHands } from "./hero/DotMatrixHands";

export async function LandingHero() {
  const t = await getTranslations("landing.hero");

  const afterAccent = t("titleAfterAccent");

  return (
    <section className="relative h-[100svh] min-h-[660px] overflow-hidden bg-canvas-warm text-ink">
      <DotMatrixHands />

      <div className="absolute left-1/2 top-[23%] z-[3] w-[min(92vw,780px)] -translate-x-1/2 text-center max-[760px]:top-[19%]">
        <h1
          className="font-body font-medium text-ink"
          style={{ fontSize: "clamp(34px, 3.4vw, 64px)", letterSpacing: "-0.035em", lineHeight: 1.06 }}
        >
          <span className="block">{t("titleLine1")}</span>
          <span className="block text-primary">{t("titleAccent")}</span>
          {afterAccent ? <span className="block">{afterAccent}</span> : null}
        </h1>

        <p
          className="mx-auto mt-6 max-w-[520px] text-pretty text-[#7b7b7b]"
          style={{ fontSize: "clamp(13px, 1.02vw, 15.5px)", lineHeight: 1.5 }}
        >
          {t("subtitle")}
        </p>

        <div className="cta-glow" style={{ marginTop: "clamp(30px, 3.2vw, 46px)" }}>
          <Link href="/sign-up" className="cta-glow__link">
            {t("cta")}
          </Link>
        </div>
      </div>

      <ul
        className="absolute inset-x-0 bottom-[clamp(28px,6vh,64px)] z-[3] flex flex-wrap items-center justify-center gap-x-[clamp(18px,2.6vw,38px)] gap-y-2 px-6 text-[#8d8d8d] max-[760px]:text-[13px]"
        style={{ fontSize: "clamp(14px, 1.05vw, 15.5px)", letterSpacing: "-0.005em" }}
      >
        {[t("proof1"), t("proof2"), t("proof3")].map((item) => (
          <li key={item} className="inline-flex items-center gap-[7px]">
            <svg
              aria-hidden
              viewBox="0 0 20 20"
              className="h-[14px] w-[14px] shrink-0 fill-none stroke-current"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 10.5l4 4 8-9" />
            </svg>
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
