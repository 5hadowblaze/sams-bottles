"use client";

import * as React from "react";

import { OrderSuccess } from "@/components/commerce/OrderSuccess";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  formatGBP,
  getCartSubtotalCents,
  useCartStore,
} from "@/lib/cart-store";

type FormFields = {
  name: string;
  email: string;
  address1: string;
  address2: string;
  city: string;
  postcode: string;
};

type FormErrors = Partial<Record<keyof FormFields, string>>;

const emptyForm: FormFields = {
  name: "",
  email: "",
  address1: "",
  address2: "",
  city: "",
  postcode: "",
};

function validate(form: FormFields): FormErrors {
  const errors: FormErrors = {};

  if (!form.name.trim()) {
    errors.name = "Enter your full name.";
  }

  if (!form.email.trim()) {
    errors.email = "Enter your email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!form.address1.trim()) {
    errors.address1 = "Enter your street address.";
  }

  if (!form.city.trim()) {
    errors.city = "Enter your city.";
  }

  if (!form.postcode.trim()) {
    errors.postcode = "Enter your postcode.";
  }

  return errors;
}

export function CheckoutDialog() {
  const lines = useCartStore((s) => s.lines);
  const isCheckoutOpen = useCartStore((s) => s.isCheckoutOpen);
  const setCheckoutOpen = useCartStore((s) => s.setCheckoutOpen);
  const completeOrder = useCartStore((s) => s.completeOrder);
  const lastOrderId = useCartStore((s) => s.lastOrderId);

  const [form, setForm] = React.useState<FormFields>(emptyForm);
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [isPaying, setIsPaying] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);

  const subtotal = getCartSubtotalCents(lines);

  React.useEffect(() => {
    if (!isCheckoutOpen) {
      setForm(emptyForm);
      setErrors({});
      setIsPaying(false);
      setIsSuccess(false);
    }
  }, [isCheckoutOpen]);

  function updateField<K extends keyof FormFields>(key: K, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  async function handlePay(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsPaying(true);
    await new Promise((resolve) => setTimeout(resolve, 900));
    completeOrder();
    setIsPaying(false);
    setIsSuccess(true);
  }

  function handleOpenChange(open: boolean) {
    if (isPaying) return;
    setCheckoutOpen(open);
  }

  return (
    <Dialog open={isCheckoutOpen} onOpenChange={handleOpenChange}>
      <DialogContent
        className="sm:max-w-md"
        showCloseButton={!isPaying}
        onInteractOutside={(e) => {
          if (isPaying) e.preventDefault();
        }}
        onEscapeKeyDown={(e) => {
          if (isPaying) e.preventDefault();
        }}
      >
        {isSuccess && lastOrderId ? (
          <OrderSuccess
            orderId={lastOrderId}
            onContinue={() => setCheckoutOpen(false)}
          />
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Checkout</DialogTitle>
              <DialogDescription>
                Enter shipping details to complete this demo order. No payment
                is processed.
              </DialogDescription>
            </DialogHeader>

            <form className="grid gap-4" onSubmit={handlePay} noValidate>
              <div className="grid gap-2">
                <Label htmlFor="checkout-name">Full name</Label>
                <Input
                  id="checkout-name"
                  name="name"
                  autoComplete="name"
                  value={form.name}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "checkout-name-error" : undefined}
                  disabled={isPaying}
                  onChange={(e) => updateField("name", e.target.value)}
                />
                {errors.name && (
                  <p id="checkout-name-error" className="text-xs text-destructive">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="checkout-email">Email</Label>
                <Input
                  id="checkout-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? "checkout-email-error" : undefined
                  }
                  disabled={isPaying}
                  onChange={(e) => updateField("email", e.target.value)}
                />
                {errors.email && (
                  <p
                    id="checkout-email-error"
                    className="text-xs text-destructive"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="checkout-address1">Address</Label>
                <Input
                  id="checkout-address1"
                  name="address1"
                  autoComplete="address-line1"
                  value={form.address1}
                  aria-invalid={Boolean(errors.address1)}
                  aria-describedby={
                    errors.address1 ? "checkout-address1-error" : undefined
                  }
                  disabled={isPaying}
                  onChange={(e) => updateField("address1", e.target.value)}
                />
                {errors.address1 && (
                  <p
                    id="checkout-address1-error"
                    className="text-xs text-destructive"
                  >
                    {errors.address1}
                  </p>
                )}
              </div>

              <div className="grid gap-2">
                <Label htmlFor="checkout-address2">
                  Apartment, suite, etc.{" "}
                  <span className="font-normal text-muted-foreground">
                    (optional)
                  </span>
                </Label>
                <Input
                  id="checkout-address2"
                  name="address2"
                  autoComplete="address-line2"
                  value={form.address2}
                  disabled={isPaying}
                  onChange={(e) => updateField("address2", e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="grid gap-2">
                  <Label htmlFor="checkout-city">City</Label>
                  <Input
                    id="checkout-city"
                    name="city"
                    autoComplete="address-level2"
                    value={form.city}
                    aria-invalid={Boolean(errors.city)}
                    aria-describedby={
                      errors.city ? "checkout-city-error" : undefined
                    }
                    disabled={isPaying}
                    onChange={(e) => updateField("city", e.target.value)}
                  />
                  {errors.city && (
                    <p
                      id="checkout-city-error"
                      className="text-xs text-destructive"
                    >
                      {errors.city}
                    </p>
                  )}
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="checkout-postcode">Postcode</Label>
                  <Input
                    id="checkout-postcode"
                    name="postcode"
                    autoComplete="postal-code"
                    value={form.postcode}
                    aria-invalid={Boolean(errors.postcode)}
                    aria-describedby={
                      errors.postcode ? "checkout-postcode-error" : undefined
                    }
                    disabled={isPaying}
                    onChange={(e) => updateField("postcode", e.target.value)}
                  />
                  {errors.postcode && (
                    <p
                      id="checkout-postcode-error"
                      className="text-xs text-destructive"
                    >
                      {errors.postcode}
                    </p>
                  )}
                </div>
              </div>

              <DialogFooter className="mx-0 mb-0 rounded-none border-0 bg-transparent p-0 sm:justify-between">
                <p className="text-sm text-muted-foreground">
                  Total{" "}
                  <span className="font-medium text-foreground tabular-nums">
                    {formatGBP(subtotal)}
                  </span>
                </p>
                <Button type="submit" disabled={isPaying || lines.length === 0}>
                  {isPaying ? "Processing…" : "Pay"}
                </Button>
              </DialogFooter>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
