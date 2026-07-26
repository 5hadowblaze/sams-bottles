"use client";

/**
 * Summit Flask GLTF — meshes from public/models/sams_bottle.glb
 *
 * Meshes: Termo_Green_0 (body/Green), Termo_Rubber_0 (Rubber), Termo_Metal_0 (Metal)
 * UVs are all (0,0) — no SAM'S decal (see lib/bottle-materials.md).
 * World height ~0.266; BASE_SCALE brings hero height to ~2.25 units.
 */

import { useEffect, useMemo, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import type { Group, Mesh, MeshStandardMaterial } from "three";
import { Color } from "three";
import { withBasePath } from "@/lib/base-path";
import {
  getFlaskMaterialPreset,
  useFlaskColorStore,
  type FlaskColorId,
} from "@/lib/flask-color-store";

export const FLASK_MODEL_PATH = "/models/sams_bottle.glb";
/** Resolved at runtime so GitHub Pages /basePath works. */
export function flaskModelUrl(): string {
  return withBasePath(FLASK_MODEL_PATH);
}
/** World height ~0.266 → ~1.2 units — fits fov 34 camera at z≈4 without cropping. */
export const FLASK_BASE_SCALE = 4.5;

type SummitFlaskProps = {
  /** Optional override; otherwise reads flask color store. */
  colorId?: FlaskColorId;
};

export function SummitFlask({ colorId }: SummitFlaskProps) {
  const group = useRef<Group>(null);
  const { scene } = useGLTF(flaskModelUrl());
  const storeColorId = useFlaskColorStore((s) => s.colorId);
  const activeColor = colorId ?? storeColorId;

  const cloned = useMemo(() => {
    const root = scene.clone(true);
    root.traverse((obj) => {
      const mesh = obj as Mesh;
      if (!mesh.isMesh) return;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      if (Array.isArray(mesh.material)) {
        mesh.material = mesh.material.map((m) => m.clone());
      } else if (mesh.material) {
        mesh.material = mesh.material.clone();
      }
    });
    return root;
  }, [scene]);

  const bodyMaterials = useMemo(() => {
    const mats: MeshStandardMaterial[] = [];
    cloned.traverse((obj) => {
      const mesh = obj as Mesh;
      if (!mesh.isMesh) return;
      const matsList = Array.isArray(mesh.material)
        ? mesh.material
        : [mesh.material];
      for (const mat of matsList) {
        if (!mat) continue;
        const std = mat as MeshStandardMaterial;
        if (std.name === "Green" || mesh.name.includes("Green")) {
          mats.push(std);
        }
      }
    });
    return mats;
  }, [cloned]);

  useEffect(() => {
    const preset = getFlaskMaterialPreset(activeColor);
    const color = new Color(preset.color);
    for (const mat of bodyMaterials) {
      mat.color.copy(color);
      mat.metalness = preset.metalness;
      mat.roughness = preset.roughness;
      mat.envMapIntensity = 0.85;
      mat.needsUpdate = true;
    }

    // Polish non-body materials once (cap + gasket)
    cloned.traverse((obj) => {
      const mesh = obj as Mesh;
      if (!mesh.isMesh || !mesh.material) return;
      const mats = Array.isArray(mesh.material)
        ? mesh.material
        : [mesh.material];
      for (const mat of mats) {
        const std = mat as MeshStandardMaterial;
        if (std.name === "Metal" || mesh.name.includes("Metal")) {
          std.color.set("#C5D0D6");
          std.metalness = 0.92;
          std.roughness = 0.22;
          std.envMapIntensity = 1.1;
          std.needsUpdate = true;
        }
        if (std.name === "Rubber" || mesh.name.includes("Rubber")) {
          std.color.set("#1a1a1a");
          std.metalness = 0.05;
          std.roughness = 0.72;
          std.needsUpdate = true;
        }
      }
    });
  }, [activeColor, bodyMaterials, cloned]);

  return (
    <group ref={group} dispose={null} scale={FLASK_BASE_SCALE}>
      <primitive object={cloned} />
    </group>
  );
}

/** Call only when mounting the WebGL path (avoid GLB fetch on reduced-motion). */
export function preloadSummitFlask() {
  useGLTF.preload(flaskModelUrl());
}
