"use client";

import * as React from "react";

import { BlurFade, SectionEnter, TextReveal } from "@/components/motion";
import {
  StoryBody,
  StoryEyebrow,
  StorySectionFrame,
} from "@/components/sections/story-layout";
import { GlassCta } from "@/components/ui/glass-cta";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { formatGBP, useCartStore } from "@/lib/cart-store";
import { collection as collectionCopy } from "@/lib/copy";
import {
  useFlaskColorStore,
  type FlaskColorId,
} from "@/lib/flask-color-store";
import {
  summitFlask,
  type ProductColor,
  type ProductSize,
} from "@/lib/products";
import { cn } from "@/lib/utils";

/**
 * Collection — size / color / price / Add to cart.
 * 3D layer shows three colorways; selecting a swatch centers that flask.
 */
export function CollectionSection() {
  const add = useCartStore((s) => s.add);
  const openCart = useCartStore((s) => s.openCart);
  const setFlaskColorId = useFlaskColorStore((s) => s.setColorId);
  const colorId = useFlaskColorStore((s) => s.colorId);

  const [size, setSize] = React.useState<ProductSize>(summitFlask.sizes[0]);
  const [qty, setQty] = React.useState(1);
  const [justAdded, setJustAdded] = React.useState(false);

  const selectedColor =
    summitFlask.colors.find((c) => c.id === colorId) ?? summitFlask.colors[0];
  const priceCents = summitFlask.priceCents[size];

  function selectColor(id: string) {
    setFlaskColorId(id as FlaskColorId);
  }

  function handleAdd() {
    add({
      productId: summitFlask.id,
      size,
      colorId: selectedColor.id,
      qty,
    });
    setJustAdded(true);
    openCart();
    window.setTimeout(() => setJustAdded(false), 1600);
  }

  return (
    <StorySectionFrame
      id="collection"
      ariaLabel="Collection"
      align="center"
      className="items-end max-md:pt-[52vh] pb-24 md:items-end md:pb-24 md:pt-[54vh]"
    >
      <SectionEnter amount={0.2} className="mx-auto w-full max-w-md">
        {/* Solid panel — no backdrop blur so type stays sharp over the 3D */}
        <div className="rounded-2xl border border-steel/35 bg-glacier p-6 shadow-sm sm:p-8">
          <BlurFade>
            <StoryEyebrow>{collectionCopy.eyebrow}</StoryEyebrow>
          </BlurFade>

          <TextReveal
            text={collectionCopy.headline}
            as="h2"
            className="mt-3 text-2xl font-semibold tracking-tight text-deep-water sm:text-3xl"
            delay={0.06}
          />

          <BlurFade delay={0.15}>
            <StoryBody className="mt-3 text-base">{collectionCopy.body}</StoryBody>
          </BlurFade>

          <BlurFade delay={0.2}>
            <p className="mt-6 font-mono text-2xl font-medium tabular-nums tracking-tight text-deep-water">
              {formatGBP(priceCents)}
            </p>
          </BlurFade>

          <fieldset className="mt-8">
            <Legend>{collectionCopy.sizeLabel}</Legend>
            <div
              className="mt-3 flex gap-2"
              role="radiogroup"
              aria-label={collectionCopy.sizeLabel}
            >
              {summitFlask.sizes.map((option) => (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={size === option}
                  onClick={() => setSize(option)}
                  className={cn(
                    "rounded-full px-4 py-2 font-mono text-sm tabular-nums transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                    size === option
                      ? "bg-deep-water text-glacier"
                      : "border border-steel/40 bg-ice/50 text-deep-water/80 hover:bg-ice"
                  )}
                >
                  {option} ml
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-6">
            <Legend>{collectionCopy.colorLabel}</Legend>
            <div
              className="mt-3 flex flex-wrap gap-3"
              role="radiogroup"
              aria-label={collectionCopy.colorLabel}
            >
              {summitFlask.colors.map((color) => (
                <ColorSwatch
                  key={color.id}
                  color={color}
                  selected={colorId === color.id}
                  onSelect={() => selectColor(color.id)}
                />
              ))}
            </div>
            <p className="mt-2.5 text-sm text-deep-water/60">
              {selectedColor.name}
            </p>
          </fieldset>

          <div className="mt-6 grid gap-2">
            <Label
              htmlFor="collection-qty"
              className="text-[11px] font-medium uppercase tracking-[0.14em] text-deep-water/55"
            >
              Qty
            </Label>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                className="rounded-full border-steel/50"
                aria-label="Decrease quantity"
                disabled={qty <= 1}
                onClick={() => setQty((q) => Math.max(1, q - 1))}
              >
                −
              </Button>
              <input
                id="collection-qty"
                type="number"
                min={1}
                max={99}
                value={qty}
                className="h-8 w-14 rounded-full border border-steel/50 bg-white/80 px-2 text-center font-mono text-sm tabular-nums outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                onChange={(e) => {
                  const next = Number.parseInt(e.target.value, 10);
                  if (Number.isNaN(next)) return;
                  setQty(Math.min(99, Math.max(1, next)));
                }}
              />
              <Button
                type="button"
                variant="outline"
                size="icon-sm"
                className="rounded-full border-steel/50"
                aria-label="Increase quantity"
                disabled={qty >= 99}
                onClick={() => setQty((q) => Math.min(99, q + 1))}
              >
                +
              </Button>
            </div>
          </div>

          <div className="mt-8">
            <GlassCta type="button" className="w-full" onClick={handleAdd}>
              {justAdded ? collectionCopy.added : collectionCopy.addToCart}
            </GlassCta>
          </div>
        </div>
      </SectionEnter>
    </StorySectionFrame>
  );
}

function Legend({ children }: { children: React.ReactNode }) {
  return (
    <legend className="text-[11px] font-medium uppercase tracking-[0.14em] text-deep-water/55">
      {children}
    </legend>
  );
}

function ColorSwatch({
  color,
  selected,
  onSelect,
}: {
  color: ProductColor;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      aria-label={color.name}
      title={color.name}
      onClick={onSelect}
      className={cn(
        "size-9 rounded-full border-2 shadow-sm transition outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        selected
          ? "scale-110 border-deep-water"
          : "border-steel/70 hover:border-deep-water/50",
        color.id === "glacier" && "ring-1 ring-inset ring-steel/80"
      )}
      style={{ backgroundColor: color.hex }}
    />
  );
}
