"use client";

/**
 * GSAP ScrollTrigger scrub → bottle pose.
 * Uses native page scroll (NOT drei ScrollControls) so HTML cart/checkout stay normal.
 */

import { useEffect, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Group, Mesh } from "three";
import {
  IDLE_YAW_AMPLITUDE,
  IDLE_YAW_SPEED,
  STORY_SCROLL_ID,
  sampleBottlePose,
  type BottlePose,
} from "@/lib/scroll-timeline";
import { useStoryPhaseStore } from "@/lib/story-phase-store";

gsap.registerPlugin(ScrollTrigger);

export { STORY_SCROLL_ID };

type ScrollRigProps = {
  /** Position + scale (shadow is a child so it shares X). */
  target: RefObject<Group | null>;
  /** Rotation only — keeps the ground disc flat. */
  spin?: RefObject<Group | null>;
  /** Soft disc under the flask. */
  shadow?: RefObject<Mesh | null>;
  reducedMotion?: boolean;
};

export function ScrollRig({
  target,
  spin,
  shadow,
  reducedMotion = false,
}: ScrollRigProps) {
  const progress = useRef(0);
  const viewportWidth = useRef(
    typeof window !== "undefined" ? window.innerWidth : 1280,
  );
  const pose = useRef<BottlePose>(
    sampleBottlePose(0, { viewportWidth: viewportWidth.current }),
  );
  const setProgress = useStoryPhaseStore((s) => s.setProgress);

  useEffect(() => {
    viewportWidth.current = window.innerWidth;

    if (reducedMotion) {
      progress.current = 0;
      pose.current = sampleBottlePose(0, {
        viewportWidth: viewportWidth.current,
      });
      setProgress(0);
      return;
    }

    const triggerEl = document.getElementById(STORY_SCROLL_ID);
    if (!triggerEl) return;

    const proxy = { p: 0 };
    const ctx = gsap.context(() => {
      gsap.to(proxy, {
        p: 1,
        ease: "none",
        scrollTrigger: {
          trigger: triggerEl,
          start: "top top",
          end: "bottom bottom",
          // Stickier section pacing without fighting native scroll
          scrub: 1.35,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            progress.current = self.progress;
            pose.current = sampleBottlePose(self.progress, {
              viewportWidth: viewportWidth.current,
            });
            setProgress(self.progress);
          },
        },
      });
    });

    const onResize = () => {
      viewportWidth.current = window.innerWidth;
      pose.current = sampleBottlePose(progress.current, {
        viewportWidth: viewportWidth.current,
      });
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      ctx.revert();
    };
  }, [reducedMotion, setProgress]);

  useFrame(({ clock }) => {
    const group = target.current;
    if (!group) return;

    const blend = useStoryPhaseStore.getState().collectionBlend;
    const p = pose.current;
    const idle =
      reducedMotion || progress.current > 0.65 || blend > 0.4
        ? 0
        : Math.sin(clock.elapsedTime * IDLE_YAW_SPEED) * IDLE_YAW_AMPLITUDE;

    // Single flask fades as Collection starts — stays gone through Founder
    const collectionEnter = Math.min(
      1,
      Math.max(0, (progress.current - 0.68) / 0.1),
    );
    const storyVisible = 1 - collectionEnter;
    group.position.set(p.x, p.y, p.z);
    group.scale.setScalar(Math.max(0.001, p.scale * Math.max(0, storyVisible)));
    group.visible = storyVisible > 0.04;

    const spinGroup = spin?.current;
    if (spinGroup) {
      spinGroup.rotation.set(p.rotX, p.rotY + idle, 0);
    } else {
      group.rotation.set(p.rotX, p.rotY + idle, 0);
    }

    if (shadow?.current) {
      // Local to pose group — stays under the bottle; hide in collection mode
      shadow.current.position.set(0, -0.22, 0);
      shadow.current.visible = blend < 0.4 && storyVisible > 0.08;
      const mat = shadow.current.material;
      if (mat && "opacity" in mat) {
        (mat as { opacity: number }).opacity =
          0.14 * Math.max(0.4, storyVisible);
      }
    }
  });

  return null;
}
