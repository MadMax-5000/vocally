"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

export function BlogShare() {
  const t = useTranslations("blog");
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Dismissing the share sheet or a blocked clipboard is not an error worth surfacing.
    }
  };

  return (
    <button
      type="button"
      onClick={share}
      className="font-inter text-[14px] text-white/60 transition-colors hover:text-white"
    >
      {copied ? t("copied") : t("share")}
    </button>
  );
}
