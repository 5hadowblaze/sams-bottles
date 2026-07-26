"use client";

import * as React from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { VariantProps } from "class-variance-authority";

type GlassCtaProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    href?: string;
  };

/**
 * Primary CTA — clean solid fill, soft hover lift. No SVG distortion on text.
 */
export function GlassCta({
  className,
  variant = "default",
  size = "lg",
  href,
  children,
  ...props
}: GlassCtaProps) {
  const classes = cn(
    "rounded-full px-6 font-medium",
    "bg-deep-water text-glacier",
    "border border-transparent",
    "transition-[transform,background-color,box-shadow] duration-200",
    "hover:bg-deep-water/90 hover:shadow-md hover:-translate-y-0.5",
    "active:translate-y-0",
    className
  );

  if (href) {
    return (
      <a href={href} className={cn(buttonVariants({ variant, size }), classes)}>
        {children}
      </a>
    );
  }

  return (
    <Button variant={variant} size={size} className={classes} {...props}>
      {children}
    </Button>
  );
}
