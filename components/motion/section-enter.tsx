"use client";

import { motion, type HTMLMotionProps, useReducedMotion } from "motion/react";
import * as React from "react";

import { cn } from "@/lib/utils";

/** Shared Alpine motion easing — soft, unhurried */
export const alpineEase = [0.22, 1, 0.36, 1] as const;

export const motionPresets = {
  sectionEnter: {
    hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)" },
  },
  sectionExit: {
    opacity: 0,
    y: -12,
    filter: "blur(4px)",
  },
  fadeUp: {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0 },
  },
  blurIn: {
    hidden: { opacity: 0, filter: "blur(10px)" },
    visible: { opacity: 1, filter: "blur(0px)" },
  },
} as const;

export const defaultTransition = {
  duration: 0.7,
  ease: alpineEase,
};

type SectionEnterProps = HTMLMotionProps<"div"> & {
  /** Stagger delay in seconds */
  delay?: number;
  /** Once in view only (default true) */
  once?: boolean;
  /** Viewport amount 0–1 */
  amount?: number;
};

/**
 * Section enter/exit preset — Magic UI–style blur fade + lift.
 * Disables blur/offset under prefers-reduced-motion.
 */
export function SectionEnter({
  className,
  children,
  delay = 0,
  once = true,
  amount = 0.25,
  ...props
}: SectionEnterProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      initial={reduce ? false : "hidden"}
      whileInView="visible"
      exit={reduce ? undefined : motionPresets.sectionExit}
      variants={
        reduce
          ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
          : motionPresets.sectionEnter
      }
      transition={{ ...defaultTransition, delay }}
      viewport={{ once, amount }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
