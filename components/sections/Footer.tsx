"use client";

import { BlurFade, SectionEnter } from "@/components/motion";
import { FounderAvatar } from "@/components/founder/FounderAvatar";
import { footer, founder } from "@/lib/copy";

/** Site footer — maker mark top-left, trust strip, copyright. */
export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-steel/30 bg-gradient-to-b from-transparent to-ice/40 px-4 py-14 sm:px-6 sm:py-16">
      <SectionEnter className="mx-auto max-w-5xl">
        {/* Top row: maker icon left, tagline right */}
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <BlurFade>
            <a
              href="#founder"
              className="group inline-flex items-center gap-3 rounded-full outline-none transition-opacity hover:opacity-90 focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <FounderAvatar size="sm" />
              <span className="text-left">
                <span className="block text-[10px] font-medium uppercase tracking-[0.16em] text-deep-water/45">
                  {footer.makerLabel}
                </span>
                <span className="mt-0.5 block text-sm font-semibold tracking-tight text-deep-water group-hover:text-deep-water/80">
                  {founder.name}
                </span>
              </span>
            </a>
          </BlurFade>

          <BlurFade delay={0.06} className="sm:max-w-sm sm:text-right">
            <p className="text-sm font-medium tracking-tight text-deep-water/80">
              {footer.tagline}
            </p>
          </BlurFade>
        </div>

        <BlurFade delay={0.12}>
          <ul className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-2 sm:justify-center">
            {footer.trust.map((item) => (
              <li
                key={item}
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-deep-water/45"
              >
                {item}
              </li>
            ))}
          </ul>
        </BlurFade>

        <BlurFade delay={0.18}>
          <p className="mt-10 text-xs text-deep-water/35 sm:text-center">
            {footer.copyright}
          </p>
        </BlurFade>
      </SectionEnter>
    </footer>
  );
}
