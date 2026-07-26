import { create } from "zustand";

type StoryPhaseState = {
  /** Scroll progress 0→1 across story sections */
  progress: number;
  setProgress: (p: number) => void;
  /** 0 = single flask story, 1 = collection triple-color mode */
  collectionBlend: number;
};

/**
 * Shared scroll phase for the 3D scene (updated by ScrollRig).
 * Collection blend ramps in near the end so three colorways can fan out.
 */
export const useStoryPhaseStore = create<StoryPhaseState>((set) => ({
  progress: 0,
  collectionBlend: 0,
  setProgress: (p) => {
    const progress = Math.min(1, Math.max(0, p));
    // Fan in for Collection (~0.68→0.78), clear early for Founder (~0.84→0.92)
    const enter = Math.min(1, Math.max(0, (progress - 0.68) / 0.1));
    const exit = Math.min(1, Math.max(0, (progress - 0.84) / 0.08));
    const collectionBlend = enter * (1 - exit);
    set({ progress, collectionBlend });
  },
}));
