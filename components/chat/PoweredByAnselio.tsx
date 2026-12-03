import Image from "next/image";
import { BRAND_NAME, BRAND_URL } from "@/lib/constants/brand";

/**
 * The attribution link is the one backlink this product can earn at scale: it is rendered
 * on every customer site that embeds the widget. Keep it a plain, followable anchor — a
 * rel="nofollow" here would throw that away.
 */
export function PoweredByAnselio() {
  return (
    <div className="flex items-center justify-center gap-1.5 py-1 opacity-45 transition-opacity hover:opacity-80">
      <Image
        src="/images/logo-black.png"
        alt=""
        width={14}
        height={14}
        className="size-3.5 shrink-0 object-contain"
        aria-hidden
      />
      <a
        href={`${BRAND_URL}/?utm_source=widget&utm_medium=embed&utm_campaign=powered_by`}
        target="_blank"
        rel="noopener"
        className="text-[11px] text-muted underline-offset-2 hover:underline"
      >
        Powered by {BRAND_NAME}
      </a>
    </div>
  );
}
