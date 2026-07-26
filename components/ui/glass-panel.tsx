import * as React from "react";

import { cn } from "@/lib/utils";

export type GlassPanelProps = React.ComponentProps<"div"> & {
  /** Larger blur + stronger fill for drawers / prominent panels */
  elevated?: boolean;
  /** Soft specular top edge highlight */
  specular?: boolean;
};

/**
 * Frosted Alpine glass panel.
 * Uses backdrop-filter when supported; falls back to solid ice fill.
 */
export function GlassPanel({
  className,
  elevated = false,
  specular = true,
  children,
  ...props
}: GlassPanelProps) {
  return (
    <div
      data-slot="glass-panel"
      className={cn(
        elevated ? "glass-surface-lg" : "glass-surface",
        specular && "glass-specular",
        "rounded-2xl",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
