"use client";

/**
 * Client-only entry for the sticky bottle canvas (dynamic import, ssr: false).
 * Color API for Collection: `useFlaskColorStore` / `setFlaskColorId` from `@/lib/flask-color-store`.
 */

import dynamic from "next/dynamic";

const BottleScene = dynamic(
  () =>
    import("@/components/three/BottleScene").then((m) => m.BottleScene),
  {
    ssr: false,
    loading: () => (
      <div
        className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center"
        aria-hidden
      >
        <div className="h-24 w-24 animate-pulse rounded-full bg-ice/50 blur-sm" />
      </div>
    ),
  },
);

export function StickyBottleCanvas() {
  return <BottleScene />;
}
