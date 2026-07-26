import { cn } from "@/lib/utils";

export type SpecChipProps = {
  label: string;
  value: string;
  className?: string;
};

/**
 * Quiet mono spec pill — solid ice fill, no backdrop blur (keeps type sharp).
 */
export function SpecChip({ label, value, className }: SpecChipProps) {
  return (
    <div
      className={cn(
        "inline-flex items-baseline gap-2.5 rounded-full border border-steel/40 bg-ice/70 px-4 py-2",
        className
      )}
    >
      <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-deep-water/55">
        {label}
      </span>
      <span className="font-mono text-sm font-medium tabular-nums tracking-tight text-deep-water">
        {value}
      </span>
    </div>
  );
}
