"use client";

import { CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type OrderSuccessProps = {
  orderId: string;
  onContinue: () => void;
};

export function OrderSuccess({ orderId, onContinue }: OrderSuccessProps) {
  return (
    <div className="grid gap-4">
      <DialogHeader className="items-center text-center sm:items-center">
        <div
          className="mb-1 flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary"
          aria-hidden
        >
          <CheckCircle2 className="size-6" />
        </div>
        <DialogTitle>Order successful</DialogTitle>
        <DialogDescription>
          Thanks for trying the Sam&apos;s Bottles demo checkout. Your cart has
          been cleared — no payment was taken.
        </DialogDescription>
      </DialogHeader>

      <div className="rounded-lg border border-border bg-muted/40 px-3 py-3 text-center">
        <p className="text-xs uppercase tracking-wider text-muted-foreground">
          Order ID
        </p>
        <p className="mt-1 font-mono text-sm font-medium tracking-wide text-foreground">
          {orderId}
        </p>
      </div>

      <DialogFooter className="mx-0 mb-0 rounded-none border-0 bg-transparent p-0 sm:justify-center">
        <Button type="button" className="w-full sm:w-auto" onClick={onContinue}>
          Continue shopping
        </Button>
      </DialogFooter>
    </div>
  );
}
