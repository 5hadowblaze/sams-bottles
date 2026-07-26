"use client";

import { BlurFade, SectionEnter, TextReveal } from "@/components/motion";
import { FounderAvatar } from "@/components/founder/FounderAvatar";
import { founder } from "@/lib/copy";

/**
 * Full founder moment — photo + short bio.
 * Placed after Collection so the product story leads, then the maker.
 */
export function FounderSection() {
  return (
    <section
      id="founder"
      aria-label="Founder"
      className="relative z-10 flex min-h-[100svh] snap-start snap-always flex-col justify-center bg-gradient-to-b from-glacier via-glacier to-ice/60 px-4 py-24 sm:px-6 sm:py-28 lg:px-10"
    >
      <SectionEnter
        amount={0.25}
        className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[auto_1fr] md:items-center md:gap-14"
      >
        <BlurFade className="flex justify-center md:justify-start">
          <div className="relative">
            <div
              className="absolute -inset-3 rounded-full bg-gradient-to-br from-mineral/25 via-ice/40 to-transparent blur-xl"
              aria-hidden
            />
            <FounderAvatar size="xl" className="relative shadow-lg" />
          </div>
        </BlurFade>

        <div className="text-center md:text-left">
          <BlurFade delay={0.05}>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-mineral">
              {founder.eyebrow}
            </p>
          </BlurFade>

          <TextReveal
            text={founder.name}
            as="h2"
            className="mt-3 justify-center text-3xl font-semibold tracking-tight text-deep-water sm:text-4xl md:justify-start"
            delay={0.08}
          />

          <BlurFade delay={0.18}>
            <p className="mt-1.5 text-sm font-medium text-deep-water/55">
              {founder.role}
            </p>
          </BlurFade>

          <BlurFade delay={0.24}>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-deep-water/75 sm:text-lg md:mx-0">
              {founder.bio}
            </p>
          </BlurFade>

          <BlurFade delay={0.3}>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-deep-water/55 md:mx-0">
              {founder.note}
            </p>
          </BlurFade>
        </div>
      </SectionEnter>
    </section>
  );
}
