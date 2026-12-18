import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export const inputClass =
  "h-12 w-full rounded-2xl border border-line bg-card px-4 text-[15px] text-ink placeholder:text-muted/70 transition focus:border-ink focus:outline-none focus:ring-4 focus:ring-lime/40";

export function Field({
  label,
  hint,
  className,
  ...props
}: ComponentProps<"input"> & { label: string; hint?: string }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-ink">{label}</span>
      <input className={cn(inputClass, className)} {...props} />
      {hint ? <span className="block text-xs text-muted">{hint}</span> : null}
    </label>
  );
}
