"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

type TocSection = { id: string; h2: string };

/**
 * Sticky table of contents for a post. Active section is computed from scroll position
 * (simpler and more predictable than IntersectionObserver when sections are uneven), and
 * clicks scroll smoothly while keeping the hash shareable.
 */
export function BlogTableOfContents({
  sections,
  label,
}: {
  sections: TocSection[];
  label: string;
}) {
  const [active, setActive] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => Boolean(element));
    if (elements.length === 0) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      let current = elements[0].id;
      for (const element of elements) {
        if (element.getBoundingClientRect().top <= 140) current = element.id;
      }
      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [sections]);

  const go = (id: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const element = document.getElementById(id);
    if (!element) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
    setActive(id);
    event.currentTarget.closest("details")?.removeAttribute("open");
  };

  const links = (className: string) => (
    <ul className={className}>
      {sections.map((section, index) => {
        const isActive = section.id === active;
        return (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              onClick={go(section.id)}
              aria-current={isActive ? "location" : undefined}
              className={cn(
                "block font-inter text-[14px] leading-snug transition-colors",
                isActive ? "text-white" : "text-white/40 hover:text-white/70",
              )}
            >
              {index + 1}. {section.h2}
            </a>
          </li>
        );
      })}
    </ul>
  );

  return (
    <>
      <aside className="hidden lg:block">
        <nav aria-label={label} className="sticky top-10">
          {links("space-y-4")}
        </nav>
      </aside>

      <details className="group lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between font-inter text-[14px] text-white/60">
          {label}
          <span aria-hidden className="text-white/40 transition-transform group-open:rotate-45">
            +
          </span>
        </summary>
        {links("mt-4 space-y-4")}
      </details>
    </>
  );
}
