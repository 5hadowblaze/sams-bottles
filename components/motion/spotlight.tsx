"use client";

import { useReducedMotion } from "motion/react";
import * as React from "react";

import { cn } from "@/lib/utils";

type SpotlightProps = React.ComponentProps<"div"> & {
  /** Soft mineral fill — avoid neon/purple defaults */
  fill?: string;
};

/**
 * Aceternity-inspired spotlight — mineral ice wash for hero atmosphere.
 * Disabled under prefers-reduced-motion (static soft glow instead).
 */
export function Spotlight({
  className,
  fill = "#7BA3B8",
  ...props
}: SpotlightProps) {
  const reduce = useReducedMotion();

  return (
    <div
      data-slot="spotlight"
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
      {...props}
    >
      <svg
        className={cn(
          "absolute left-1/2 top-0 h-[160%] w-[180%] -translate-x-1/2 -translate-y-[35%]",
          !reduce && "animate-spotlight opacity-0"
        )}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 3787 2842"
        fill="none"
      >
        <g filter="url(#alpine-spotlight-blur)">
          <ellipse
            cx="1924.71"
            cy="273.501"
            rx="1924.71"
            ry="273.501"
            transform="matrix(-0.822377 -0.568943 -0.568943 0.822377 3631.88 2291.09)"
            fill={fill}
            fillOpacity={reduce ? 0.18 : 0.22}
          />
        </g>
        <defs>
          <filter
            id="alpine-spotlight-blur"
            x="0.860352"
            y="0.838989"
            width="3785.16"
            height="2840.26"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="BackgroundImageFix"
              result="shape"
            />
            <feGaussianBlur
              stdDeviation="151"
              result="effect1_foregroundBlur"
            />
          </filter>
        </defs>
      </svg>
    </div>
  );
}
