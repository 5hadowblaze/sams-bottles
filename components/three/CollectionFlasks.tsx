"use client";

/**
 * Three Summit Flasks for Collection — selected color centers large;
 * the other two flank and reshuffle when the swatch changes.
 */

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { SummitFlask } from "@/components/three/SummitFlask";
import {
  useFlaskColorStore,
  type FlaskColorId,
} from "@/lib/flask-color-store";

const COLOR_ORDER: FlaskColorId[] = ["glacier", "mineral", "midnight"];

type Slot = {
  colorId: FlaskColorId;
  x: number;
  scale: number;
  z: number;
  y: number;
};

function slotsForSelection(selected: FlaskColorId): Slot[] {
  const others = COLOR_ORDER.filter((c) => c !== selected);
  // Keep X within ~±1.0 — camera fov 32 @ z≈4.4 only sees ~±1.25 at origin
  return [
    {
      colorId: others[0],
      x: -0.95,
      y: -0.05,
      scale: 0.82,
      z: -0.55,
    },
    {
      colorId: selected,
      x: 0,
      y: -0.05,
      scale: 1.12,
      z: -0.15,
    },
    {
      colorId: others[1],
      x: 0.95,
      y: -0.05,
      scale: 0.82,
      z: -0.55,
    },
  ];
}

function FlaskSlot({
  slot,
  blend,
}: {
  slot: Slot;
  blend: number;
}) {
  const ref = useRef<Group>(null);
  const current = useRef({
    x: slot.x,
    y: slot.y,
    z: slot.z,
    scale: slot.scale,
  });

  useFrame((_, dt) => {
    const g = ref.current;
    if (!g) return;
    const k = 1 - Math.exp(-9 * dt);
    current.current.x += (slot.x - current.current.x) * k;
    current.current.y += (slot.y - current.current.y) * k;
    current.current.z += (slot.z - current.current.z) * k;
    current.current.scale += (slot.scale - current.current.scale) * k;

    const s = current.current.scale * Math.max(0, blend);
    g.position.set(current.current.x, current.current.y, current.current.z);
    g.scale.setScalar(s);
    g.visible = blend > 0.02 && s > 0.05;
  });

  return (
    <group ref={ref}>
      <SummitFlask colorId={slot.colorId} />
    </group>
  );
}

type CollectionFlasksProps = {
  blend: number;
};

export function CollectionFlasks({ blend }: CollectionFlasksProps) {
  const selected = useFlaskColorStore((s) => s.colorId);
  const slots = useMemo(() => slotsForSelection(selected), [selected]);

  if (blend < 0.01) return null;

  return (
    <group>
      {slots.map((slot) => (
        <FlaskSlot key={slot.colorId} slot={slot} blend={blend} />
      ))}
    </group>
  );
}
