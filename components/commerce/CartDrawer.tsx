"use client";

import { Minus, Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  formatGBP,
  getCartSubtotalCents,
  getLineSubtotalCents,
  useCartStore,
  type CartLine,
} from "@/lib/cart-store";
import { products, summitFlask } from "@/lib/products";

function resolveLine(line: CartLine) {
  const product = products.find((p) => p.id === line.productId) ?? summitFlask;
  const color =
    product.colors.find((c) => c.id === line.colorId) ?? product.colors[0];
  return { product, color };
}

function CartLineRow({ line }: { line: CartLine }) {
  const setQty = useCartStore((s) => s.setQty);
  const remove = useCartStore((s) => s.remove);
  const { product, color } = resolveLine(line);

  return (
    <li className="flex flex-col gap-3 py-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="font-medium text-foreground">{product.name}</p>
          <p className="mt-1 text-muted-foreground">
            {line.size}ml · {color.name}
          </p>
          <div className="mt-2 flex items-center gap-2">
            <span
              aria-hidden
              className="inline-block size-3 rounded-full border border-border"
              style={{ backgroundColor: color.hex }}
            />
            <span className="text-xs text-muted-foreground">
              {formatGBP(getLineSubtotalCents(line))}
            </span>
          </div>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label={`Remove ${product.name} ${line.size}ml ${color.name}`}
          onClick={() => remove(line.productId, line.size, line.colorId)}
        >
          <Trash2 />
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="icon-sm"
          aria-label="Decrease quantity"
          disabled={line.qty <= 1}
          onClick={() =>
            setQty(line.productId, line.size, line.colorId, line.qty - 1)
          }
        >
          <Minus />
        </Button>
        <span
          className="min-w-8 text-center tabular-nums"
          aria-live="polite"
          aria-label={`Quantity ${line.qty}`}
        >
          {line.qty}
        </span>
        <Button
          type="button"
          variant="outline"
          size="icon-sm"
          aria-label="Increase quantity"
          onClick={() =>
            setQty(line.productId, line.size, line.colorId, line.qty + 1)
          }
        >
          <Plus />
        </Button>
      </div>
    </li>
  );
}

export function CartDrawer() {
  const lines = useCartStore((s) => s.lines);
  const isCartOpen = useCartStore((s) => s.isCartOpen);
  const setCartOpen = useCartStore((s) => s.setCartOpen);
  const openCheckout = useCartStore((s) => s.openCheckout);
  const subtotal = getCartSubtotalCents(lines);
  const isEmpty = lines.length === 0;

  return (
    <Sheet open={isCartOpen} onOpenChange={setCartOpen}>
      <SheetContent side="right" className="w-full gap-0 sm:max-w-md">
        <SheetHeader className="border-b border-border">
          <SheetTitle>Your cart</SheetTitle>
          <SheetDescription>
            {isEmpty
              ? "Nothing here yet — pick a Summit Flask to begin."
              : `${lines.reduce((n, l) => n + l.qty, 0)} item${
                  lines.reduce((n, l) => n + l.qty, 0) === 1 ? "" : "s"
                } ready to check out.`}
          </SheetDescription>
        </SheetHeader>

        {isEmpty ? (
          <div className="flex flex-1 flex-col items-start justify-center gap-4 px-4 py-8">
            <p className="text-sm text-muted-foreground">
              Your cart is empty. Explore the collection and add a flask.
            </p>
            <Button asChild>
              <a href="#collection" onClick={() => setCartOpen(false)}>
                Browse collection
              </a>
            </Button>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-4">
            <ul className="divide-y divide-border">
              {lines.map((line) => (
                <CartLineRow
                  key={`${line.productId}-${line.size}-${line.colorId}`}
                  line={line}
                />
              ))}
            </ul>
          </div>
        )}

        {!isEmpty && (
          <SheetFooter className="border-t border-border">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium tabular-nums">
                {formatGBP(subtotal)}
              </span>
            </div>
            <Separator />
            <Button type="button" size="lg" className="w-full" onClick={openCheckout}>
              Checkout
            </Button>
            <p className="text-center text-xs text-muted-foreground">
              Demo checkout — no real payment will be taken.
            </p>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
