"use client";

import { BlurFade, SectionEnter, TextReveal } from "@/components/motion";
import {
  StoryBody,
  StoryCopyShell,
  StoryEyebrow,
  StorySectionFrame,
} from "@/components/sections/story-layout";
import { FounderAvatar } from "@/components/founder/FounderAvatar";
import { GlassCta } from "@/components/ui/glass-cta";
import { founder, hero } from "@/lib/copy";

/** Hero — copy in the upper band; flask fills the lower stage. */
export function HeroSection() {
  return (
    <StorySectionFrame
      id="hero"
      ariaLabel="Hero"
      align="center"
      className="items-start overflow-hidden max-md:items-start max-md:pb-16 max-md:pt-28 md:items-start md:pb-0 md:pt-24"
    >
      <SectionEnter
        amount={0.15}
        className="relative z-10 mx-auto flex min-h-[42vh] max-w-2xl flex-col items-center text-center md:min-h-[38vh]"
      >
        <StoryCopyShell>
          <BlurFade delay={0.05}>
            <StoryEyebrow>{hero.eyebrow}</StoryEyebrow>
          </BlurFade>

          <TextReveal
            text={hero.headline}
            as="h1"
            className="mt-5 justify-center text-4xl font-semibold tracking-tight text-deep-water sm:text-5xl md:text-[3.25rem] md:leading-[1.1]"
            delay={0.12}
          />

          <BlurFade delay={0.35}>
            <StoryBody className="mx-auto text-center">{hero.subhead}</StoryBody>
          </BlurFade>

          <BlurFade
            delay={0.45}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <GlassCta href="#collection">{hero.cta}</GlassCta>
            <a
              href="#build"
              className="rounded-full px-5 py-2.5 text-sm font-medium text-deep-water/65 transition-colors hover:bg-snow-glass-strong hover:text-deep-water"
            >
              {hero.ctaSecondary}
            </a>
          </BlurFade>

          <BlurFade delay={0.55} className="mt-8 flex justify-center">
            <a
              href="#founder"
              className="group inline-flex items-center gap-2.5 rounded-full border border-steel/35 bg-glacier/80 px-3 py-1.5 text-sm text-deep-water/70 transition-[border-color,background-color,color,transform] duration-200 hover:border-steel/55 hover:bg-ice hover:text-deep-water active:scale-[0.98]"
            >
              <FounderAvatar size="xs" ring={false} />
              <span className="font-medium tracking-tight">{founder.credit}</span>
            </a>
          </BlurFade>
        </StoryCopyShell>
      </SectionEnter>
      {/* Stage room for the sticky flask under the copy */}
      <div className="pointer-events-none h-[48vh] w-full md:h-[52vh]" aria-hidden />
    </StorySectionFrame>
  );
}
