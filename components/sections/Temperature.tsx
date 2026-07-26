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
import { temperature } from "@/lib/copy";

/**
 * Temperature — bottle drifts LEFT; copy sits RIGHT on desktop.
 */
export function TemperatureSection() {
  return (
    <StorySectionFrame
      id="temperature"
      ariaLabel="Temperature"
      align="right"
    >
      <SectionEnter amount={0.35}>
        <StoryCopyShell>
          <BlurFade>
            <StoryEyebrow>{temperature.eyebrow}</StoryEyebrow>
          </BlurFade>

          <TextReveal
            text={temperature.headline}
            as="h2"
            className="mt-4 text-3xl font-semibold tracking-tight text-deep-water sm:text-4xl md:text-[2.75rem] md:leading-[1.12]"
            delay={0.08}
          />

          <BlurFade delay={0.2}>
            <StoryBody>{temperature.body}</StoryBody>
          </BlurFade>

          <BlurFade delay={0.28}>
            <SpecChipRow>
              <SpecChip
                label={temperature.chips.cold.label}
                value={temperature.chips.cold.value}
              />
              <SpecChip
                label={temperature.chips.hot.label}
                value={temperature.chips.hot.value}
              />
              <SpecChip
                label={temperature.chips.range.label}
                value={temperature.chips.range.value}
              />
            </SpecChipRow>
          </BlurFade>
        </StoryCopyShell>
      </SectionEnter>
    </StorySectionFrame>
  );
}
