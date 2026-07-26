"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import * as React from "react";

import { alpineEase, defaultTransition } from "@/components/motion/section-enter";
import { cn } from "@/lib/utils";

type BlurFadeProps = HTMLMotionProps<"div"> & {
  delay?: number;
  duration?: number;
  offset?: number;
  direction?: "up" | "down" | "left" | "right";
  blur?: string;
  inView?: boolean;
  once?: boolean;
};

/**
 * Magic UI–inspired blur fade. Use for eyebrow / supporting lines.
 */
export function BlurFade({
  className,
  children,
  delay = 0,
  duration = 0.55,
  offset = 8,
  direction = "up",
  blur = "8px",
  inView = true,
  once = true,
  ...props
}: BlurFadeProps) {
  const reduce = useReducedMotion();

  const axis =
    direction === "left" || direction === "right" ? "x" : "y";
  const sign = direction === "down" || direction === "right" ? -1 : 1;

  if (reduce) {
    return (
      <motion.div className={cn(className)} initial={false} {...props}>
        {children}
      </motion.div>
    );
  }

  const hidden = {
    opacity: 0,
    filter: `blur(${blur})`,
    [axis]: offset * sign,
  };
  const visible = { opacity: 1, filter: "blur(0px)", [axis]: 0 };

  return (
    <motion.div
      className={cn(className)}
      initial={hidden}
      {...(inView
        ? { whileInView: visible, viewport: { once, amount: 0.3 } }
        : { animate: visible })}
      transition={{ duration, delay, ease: alpineEase }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

type TextRevealProps = {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  stagger?: number;
};

/**
 * Aceternity-style word reveal — staggered blur → clear.
 * Prefer for headlines only; keep body copy static for readability.
 */
export function TextReveal({
  text,
  className,
  as: Tag = "h2",
  delay = 0,
  stagger = 0.035,
}: TextRevealProps) {
  const reduce = useReducedMotion();
  const words = text.split(" ");

  if (reduce) {
    return <Tag className={className}>{text}</Tag>;
  }

  // Do not use `display: contents` here — Motion cannot orchestrate
  // variants on a contents parent, which leaves words stuck at opacity 0.
  return (
    <Tag className={cn("flex flex-wrap gap-x-[0.3em]", className)}>
      <motion.span
        className="inline"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.45 }}
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: stagger, delayChildren: delay },
          },
        }}
      >
        {words.map((word, i) => (
          <motion.span
            key={`${word}-${i}`}
            className="inline-block"
            variants={{
              hidden: { opacity: 0, y: 12, filter: "blur(6px)" },
              visible: { opacity: 1, y: 0, filter: "blur(0px)" },
            }}
            transition={defaultTransition}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : null}
          </motion.span>
        ))}
      </motion.span>
    </Tag>
  );
}
