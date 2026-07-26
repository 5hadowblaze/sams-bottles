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
import { build } from "@/lib/copy";

/**
 * Build — bottle drifts RIGHT; copy sits LEFT on desktop.
 */
export function BuildSection() {
  return (
    <StorySectionFrame id="build" ariaLabel="Build" align="left">
      <SectionEnter amount={0.35}>
        <StoryCopyShell>
          <BlurFade>
            <StoryEyebrow>{build.eyebrow}</StoryEyebrow>
          </BlurFade>

          <TextReveal
            text={build.headline}
            as="h2"
            className="mt-4 text-3xl font-semibold tracking-tight text-deep-water sm:text-4xl md:text-[2.75rem] md:leading-[1.12]"
            delay={0.08}
          />

          <BlurFade delay={0.2}>
            <StoryBody>{build.body}</StoryBody>
          </BlurFade>

          <BlurFade delay={0.28}>
            <SpecChipRow>
              <SpecChip
                label={build.chips.walls.label}
                value={build.chips.walls.value}
              />
              <SpecChip
                label={build.chips.material.label}
                value={build.chips.material.value}
              />
              <SpecChip
                label={build.chips.drop.label}
                value={build.chips.drop.value}
              />
            </SpecChipRow>
          </BlurFade>
        </StoryCopyShell>
      </SectionEnter>
    </StorySectionFrame>
  );
}
