"use client";

import { BlurFade, SectionEnter, TextReveal } from "@/components/motion";
import {
  SpecChipRow,
  StoryBody,
  StoryCopyShell,
  StoryEyebrow,
  StorySectionFrame,
} from "@/components/sections/story-layout";
import { SpecChip } from "@/components/ui/spec-chip";
import { FounderAvatar } from "@/components/founder/FounderAvatar";
import { everyday, founder } from "@/lib/copy";

/**
 * Everyday — bottle center close-up; copy centered in the lower band.
 */
export function EverydaySection() {
  return (
    <StorySectionFrame
      id="everyday"
      ariaLabel="Everyday"
      align="center"
      className="items-end max-md:pt-[50vh] md:items-end md:pb-28 md:pt-[40vh]"
    >
      <SectionEnter
        amount={0.3}
        className="mx-auto flex max-w-xl flex-col items-center text-center"
      >
        <StoryCopyShell className="w-full">
          <BlurFade>
            <StoryEyebrow>{everyday.eyebrow}</StoryEyebrow>
          </BlurFade>

          <TextReveal
            text={everyday.headline}
            as="h2"
            className="mt-4 justify-center text-3xl font-semibold tracking-tight text-deep-water sm:text-4xl md:text-[2.75rem] md:leading-[1.12]"
            delay={0.08}
          />

          <BlurFade delay={0.2}>
            <StoryBody className="mx-auto text-center">{everyday.body}</StoryBody>
          </BlurFade>

          <BlurFade delay={0.28}>
            <SpecChipRow className="justify-center">
              <SpecChip
                label={everyday.chips.leak.label}
                value={everyday.chips.leak.value}
              />
              <SpecChip
                label={everyday.chips.sizes.label}
                value={everyday.chips.sizes.value}
              />
              <SpecChip
                label={everyday.chips.fit.label}
                value={everyday.chips.fit.value}
              />
            </SpecChipRow>
          </BlurFade>

          <BlurFade delay={0.36} className="mt-8 flex justify-center">
            <a
              href="#founder"
              className="inline-flex items-center gap-2 text-sm text-deep-water/55 transition-colors hover:text-deep-water"
            >
              <FounderAvatar size="xs" ring={false} className="ring-1 ring-steel/30" />
              <span>
                Crafted by{" "}
                <span className="font-medium text-deep-water/75">
                  {founder.name}
                </span>
              </span>
            </a>
          </BlurFade>
        </StoryCopyShell>
      </SectionEnter>
    </StorySectionFrame>
  );
}
