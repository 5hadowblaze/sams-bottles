"use client";

/**
 * Sticky R3F canvas behind story sections.
 * Native scroll + GSAP ScrollTrigger (see ScrollRig). Client-only — import via dynamic ssr:false.
 */

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import type { Group, Mesh } from "three";
import {
  SummitFlask,
  preloadSummitFlask,
} from "@/components/three/SummitFlask";
import { CollectionFlasks } from "@/components/three/CollectionFlasks";
import { ScrollRig } from "@/components/three/ScrollRig";
import { useFlaskColorStore } from "@/lib/flask-color-store";
import { useStoryPhaseStore } from "@/lib/story-phase-store";

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function canUseWebGL(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      canvas.getContext("webgl") || canvas.getContext("experimental-webgl")
    );
  } catch {
    return false;
  }
}

/** Soft CSS thermos silhouette when WebGL is unavailable or reduced-motion prefers static. */
export function BottleFallback({ className = "" }: { className?: string }) {
  const colorId = useFlaskColorStore((s) => s.colorId);
  const fill =
    colorId === "midnight"
      ? "#1A3A4A"
      : colorId === "mineral"
        ? "#7BA3B8"
        : "#E8F1F6";

  return (
    <div
      className={`flex h-full w-full items-center justify-center ${className}`}
      aria-hidden
    >
      <svg
        viewBox="0 0 120 280"
        className="h-[min(52vh,420px)] w-auto drop-shadow-xl"
        role="img"
      >
        <title>Sam&apos;s Summit Flask</title>
        <rect x="42" y="8" width="36" height="28" rx="6" fill="#C5D0D6" />
        <rect x="46" y="36" width="28" height="8" rx="2" fill="#1a1a1a" />
        <path
          d="M34 48 C34 44, 86 44, 86 48 L90 220 C90 248, 30 248, 30 220 Z"
          fill={fill}
          stroke="#C5D0D6"
          strokeWidth="1.5"
        />
        <ellipse cx="60" cy="220" rx="30" ry="8" fill={fill} opacity={0.85} />
      </svg>
    </div>
  );
}

/** Soft disc under the flask — parented to the pose group (position only, no spin). */
function GroundShadow({ meshRef }: { meshRef: React.RefObject<Mesh | null> }) {
  return (
    <mesh
      ref={meshRef}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, -0.22, 0]}
      scale={[0.8, 0.4, 1]}
    >
      <circleGeometry args={[0.4, 48]} />
      <meshBasicMaterial color="#1a3a4a" transparent opacity={0.11} />
    </mesh>
  );
}

function SceneContent({ mobile }: { mobile: boolean }) {
  const poseRoot = useRef<Group>(null);
  const spinRoot = useRef<Group>(null);
  const shadowRef = useRef<Mesh>(null);
  const collectionBlend = useStoryPhaseStore((s) => s.collectionBlend);

  return (
    <>
      <ambientLight intensity={0.7} />
      <hemisphereLight
        color="#f7fbff"
        groundColor="#8aafc0"
        intensity={0.7}
      />
      <directionalLight position={[4, 7, 4]} intensity={1.55} />
      <directionalLight position={[-4, 3, -2]} intensity={0.6} />
      <directionalLight position={[1, 2, 5]} intensity={0.5} />
      {!mobile ? (
        <spotLight
          position={[2, 6, 3]}
          angle={0.4}
          penumbra={0.85}
          intensity={0.65}
        />
      ) : null}

      {/* Pose (xy + scale) wraps spin + shadow so the disc stays under the bottle */}
      <group ref={poseRoot}>
        <group ref={spinRoot}>
          <Suspense fallback={null}>
            <SummitFlask />
          </Suspense>
        </group>
        <GroundShadow meshRef={shadowRef} />
      </group>

      <Suspense fallback={null}>
        <CollectionFlasks blend={collectionBlend} />
      </Suspense>

      <ScrollRig
        target={poseRoot}
        spin={spinRoot}
        shadow={shadowRef}
      />
    </>
  );
}

export function BottleScene() {
  const [mode, setMode] = useState<"loading" | "webgl" | "fallback">(
    "loading",
  );
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const mqMobile = window.matchMedia("(max-width: 768px)");
    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncMobile = () => setMobile(mqMobile.matches);
    mqMobile.addEventListener("change", syncMobile);

    if (!canUseWebGL() || mqReduce.matches) {
      queueMicrotask(() => {
        setMobile(mqMobile.matches);
        setMode("fallback");
      });
      const onReduce = () => {
        if (mqReduce.matches || !canUseWebGL()) setMode("fallback");
      };
      mqReduce.addEventListener("change", onReduce);
      return () => {
        mqMobile.removeEventListener("change", syncMobile);
        mqReduce.removeEventListener("change", onReduce);
      };
    }

    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      setMobile(mqMobile.matches);
      if (prefersReducedMotion() || !canUseWebGL()) {
        setMode("fallback");
        return;
      }
      preloadSummitFlask();
      setMode("webgl");
    });

    return () => {
      cancelled = true;
      mqMobile.removeEventListener("change", syncMobile);
    };
  }, []);

  if (mode === "loading") {
    return (
      <div className="pointer-events-none fixed inset-0 z-[1]" aria-hidden>
        <div className="flex h-full w-full items-center justify-center">
          <div className="h-24 w-24 animate-pulse rounded-full bg-ice/60 blur-sm" />
        </div>
      </div>
    );
  }

  if (mode === "fallback") {
    return (
      <div className="pointer-events-none fixed inset-0 z-[1]" aria-hidden>
        <BottleFallback />
      </div>
    );
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-[1]" aria-hidden>
      <Canvas
        dpr={mobile ? [1, 1.25] : [1, 1.5]}
        gl={{
          antialias: !mobile,
          alpha: true,
          powerPreference: "high-performance",
        }}
        camera={{ position: [0, 0.15, 4.4], fov: 32, near: 0.1, far: 50 }}
        style={{ width: "100%", height: "100%", pointerEvents: "none" }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <SceneContent mobile={mobile} />
      </Canvas>
    </div>
  );
}
