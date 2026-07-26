"use client";

import { CartDrawer } from "@/components/commerce/CartDrawer";
import { CheckoutDialog } from "@/components/commerce/CheckoutDialog";
import { GlassNav } from "@/components/nav/GlassNav";
import { getCartItemCount, useCartStore } from "@/lib/cart-store";

/**
 * Reconciles Track 1 Alpine GlassNav with Track 4 cart badge + drawer/checkout.
 * Keeps frosted nav pill; wires count + openCart into the default cart control.
 */
export function SiteChrome() {
  const openCart = useCartStore((s) => s.openCart);
  const lines = useCartStore((s) => s.lines);
  const cartCount = getCartItemCount(lines);

  return (
    <>
      <GlassNav cartCount={cartCount} onCartClick={openCart} />
      <CartDrawer />
      <CheckoutDialog />
    </>
  );
}
