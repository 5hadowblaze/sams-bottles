"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

type GlassDistortProps = React.ComponentProps<"div"> & {
  /** Displacement scale — keep low (6–14); only applied on hover */
  intensity?: number;
  /** Disable distortion entirely */
  enabled?: boolean;
};

/**
 * SVG displacement only while hovered — never warps static text/labels.
 * Respects prefers-reduced-motion.
 */
export function GlassDistort({
  className,
  children,
  intensity = 8,
  enabled = true,
  ...props
}: GlassDistortProps) {
  const reactId = React.useId();
  const filterId = `alpine-glass-displace-${reactId.replace(/:/g, "")}`;
  const [reduceMotion, setReduceMotion] = React.useState(false);
  const [hovered, setHovered] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const active = enabled && !reduceMotion && hovered;

  return (
    <div
      data-slot="glass-distort"
      className={cn("relative isolate", className)}
      style={active ? { filter: `url(#${filterId})` } : undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      {...props}
    >
      {enabled && !reduceMotion ? (
        <svg
          aria-hidden
          className="pointer-events-none absolute h-0 w-0 overflow-hidden"
        >
          <defs>
            <filter
              id={filterId}
              x="-8%"
              y="-8%"
              width="116%"
              height="116%"
              colorInterpolationFilters="sRGB"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.012 0.04"
                numOctaves={2}
                seed={3}
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale={intensity}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
      ) : null}
      {children}
    </div>
  );
}
