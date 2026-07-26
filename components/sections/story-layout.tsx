import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export type StoryAlign = "center" | "left" | "right";

/**
 * Desktop story columns align HTML copy opposite bottle poses.
 * Mobile: copy sits in the lower band so the sticky flask reads above.
 */
export function StorySectionFrame({
  id,
  ariaLabel,
  align = "center",
  className,
  children,
}: {
  id: string;
  ariaLabel: string;
  align?: StoryAlign;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={cn(
        "relative flex min-h-[100svh] px-4 py-24 sm:px-6 lg:px-10",
        // Stickier story pacing — each section snaps into view while scrolling
        "snap-start snap-always",
        // Mobile default: leave upper viewport for the sticky bottle
        "items-end max-md:pb-20 max-md:pt-[48vh]",
        "md:items-center md:py-24",
        className
      )}
    >
      <div
        className={cn(
          "relative z-10 w-full max-w-6xl",
          align === "center" && "mx-auto",
          align === "left" &&
            "md:mr-auto md:w-[min(100%,24rem)] lg:w-[min(100%,28rem)] md:ml-[6%] lg:ml-[10%]",
          align === "right" &&
            "md:ml-auto md:w-[min(100%,24rem)] lg:w-[min(100%,28rem)] md:mr-[6%] lg:mr-[10%]"
        )}
      >
        {children}
      </div>
    </section>
  );
}

/**
 * Soft shell for story copy on small screens — solid ice, no backdrop blur
 * (backdrop blur was warping type over the 3D layer).
 */
export function StoryCopyShell({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-md:rounded-2xl max-md:border max-md:border-steel/30 max-md:bg-glacier/90 max-md:p-5 max-md:shadow-sm",
        className
      )}
    >
      {children}
    </div>
  );
}

export function StoryEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-mineral">
      {children}
    </p>
  );
}

export function StoryBody({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "mt-5 max-w-md text-base leading-relaxed text-deep-water/75 sm:text-lg",
        className
      )}
    >
      {children}
    </p>
  );
}

export function SpecChipRow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mt-8 flex flex-wrap gap-2.5", className)}>{children}</div>
  );
}
