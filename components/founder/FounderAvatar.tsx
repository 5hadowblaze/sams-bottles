"use client";

import { cn } from "@/lib/utils";
import { withBasePath } from "@/lib/base-path";
import { founder } from "@/lib/copy";

type FounderAvatarProps = {
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  className?: string;
  ring?: boolean;
};

const SIZE_MAP = {
  xs: { box: "size-7", px: 28 },
  sm: { box: "size-9", px: 36 },
  md: { box: "size-14", px: 56 },
  lg: { box: "size-24", px: 96 },
  xl: { box: "size-36 sm:size-44", px: 176 },
} as const;

/**
 * Circular portrait of Samuel Maine — used in nav, hero credit, and footer.
 * Plain <img> so GitHub Pages basePath is not stripped by next/image.
 */
export function FounderAvatar({
  size = "sm",
  className,
  ring = true,
}: FounderAvatarProps) {
  const dims = SIZE_MAP[size];

  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 overflow-hidden rounded-full bg-ice",
        ring && "ring-2 ring-steel/50 ring-offset-2 ring-offset-glacier",
        dims.box,
        className
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={withBasePath(founder.imageSrc)}
        alt={founder.imageAlt}
        width={dims.px}
        height={dims.px}
        className="size-full object-cover object-[center_18%]"
        decoding="async"
      />
    </span>
  );
}
