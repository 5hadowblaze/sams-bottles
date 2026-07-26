import { create } from "zustand";
import { summitFlask } from "@/lib/products";

export type FlaskColorId = "glacier" | "mineral" | "midnight";

export type FlaskMaterialPreset = {
  color: string;
  metalness: number;
  roughness: number;
};

/** Body (`Green`) material presets aligned to product hexes. */
export const FLASK_MATERIAL_PRESETS: Record<
  FlaskColorId,
  FlaskMaterialPreset
> = {
  glacier: {
    // Slightly cooler than page wash so the body reads on Glacier bg
    color: "#D7E4EC",
    metalness: 0.22,
    roughness: 0.32,
  },
  mineral: {
    color: "#7BA3B8",
    metalness: 0.28,
    roughness: 0.3,
  },
  midnight: {
    color: "#1A3A4A",
    metalness: 0.55,
    roughness: 0.22,
  },
};

const VALID_IDS = new Set<string>(
  summitFlask.colors.map((c) => c.id),
);

function isFlaskColorId(id: string): id is FlaskColorId {
  return VALID_IDS.has(id);
}

type FlaskColorState = {
  colorId: FlaskColorId;
  setColorId: (id: FlaskColorId | string) => void;
  preset: () => FlaskMaterialPreset;
};

/**
 * Colorway store for the sticky Summit Flask canvas.
 * Collection (Track 3) should call `useFlaskColorStore.getState().setColorId(id)`
 * or `useFlaskColorStore((s) => s.setColorId)`.
 */
export const useFlaskColorStore = create<FlaskColorState>((set, get) => ({
  // Mineral reads clearly on the Alpine wash; Glacier stays as a picker option.
  colorId: "mineral",
  setColorId: (id) => {
    if (!isFlaskColorId(id)) return;
    set({ colorId: id });
  },
  preset: () => FLASK_MATERIAL_PRESETS[get().colorId],
}));

export function getFlaskMaterialPreset(
  colorId: FlaskColorId | string,
): FlaskMaterialPreset {
  if (isFlaskColorId(colorId)) return FLASK_MATERIAL_PRESETS[colorId];
  return FLASK_MATERIAL_PRESETS.glacier;
}

/** Imperative setter for Collection / non-React callers. */
export function setFlaskColorId(id: FlaskColorId | string): void {
  useFlaskColorStore.getState().setColorId(id);
}
