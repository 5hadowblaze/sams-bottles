"use client";

import * as React from "react";
import { ShoppingBag } from "lucide-react";

import { FounderAvatar } from "@/components/founder/FounderAvatar";
import { Button } from "@/components/ui/button";
import { nav as navCopy } from "@/lib/copy";
import { cn } from "@/lib/utils";

export type GlassNavProps = {
  cartSlot?: React.ReactNode;
  cartCount?: number;
  onCartClick?: () => void;
  className?: string;
};

/**
 * Sticky Alpine nav — frosted pill without SVG distortion (keeps labels sharp).
 * Soft glass only on hover.
 */
export function GlassNav({
  cartSlot,
  cartCount = 0,
  onCartClick,
  className,
}: GlassNavProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full px-3 pt-3 sm:px-4 sm:pt-4",
        className
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-full",
          "border border-steel/35 bg-glacier/92 px-3 py-2 shadow-sm",
          "transition-[background-color,box-shadow,border-color,backdrop-filter] duration-200",
          "hover:border-steel/50 hover:bg-glacier/80 hover:shadow-md hover:backdrop-blur-md",
          "sm:px-4 sm:py-2.5"
        )}
      >
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <a
            href="#founder"
            className="rounded-full outline-none transition-transform hover:scale-[1.04] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.97]"
            aria-label={navCopy.founderAria}
            title={navCopy.founderAria}
          >
            <FounderAvatar size="xs" ring={false} className="ring-1 ring-steel/40" />
          </a>
          <a
            href="#hero"
            className="text-sm font-semibold tracking-tight text-deep-water transition-opacity hover:opacity-80 sm:text-base"
          >
            {navCopy.brand}
          </a>
        </div>

        <nav aria-label="Primary" className="min-w-0 flex-1">
          <ul className="hidden items-center justify-center gap-1 md:flex">
            {navCopy.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-full px-3 py-1.5 text-sm text-deep-water/75 transition-colors hover:bg-ice hover:text-deep-water"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="flex items-center justify-end gap-0.5 overflow-x-auto md:hidden">
            {navCopy.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-full px-2 py-1 text-xs text-deep-water/70 transition-colors hover:text-deep-water"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="shrink-0">
          {cartSlot ?? (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="relative size-9 rounded-full text-deep-water hover:bg-ice"
              aria-label={
                cartCount > 0
                  ? `${navCopy.cartAria}, ${cartCount} items`
                  : navCopy.cartEmptyAria
              }
              onClick={onCartClick}
            >
              <ShoppingBag className="size-4" />
              {cartCount > 0 ? (
                <span className="absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-deep-water font-mono text-[10px] text-glacier">
                  {cartCount > 9 ? "9+" : cartCount}
                </span>
              ) : null}
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
