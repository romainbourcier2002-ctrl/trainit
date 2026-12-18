import Link from "next/link";
import { cn } from "@/lib/cn";

/**
 * A bookable time. Slots are always green: pale green at rest, solid green on
 * hover and when selected. They give the results and profile pages their
 * colour.
 */
export function slotPillClass(selected = false, className?: string) {
  return cn(
    "inline-flex h-10 min-w-[72px] items-center justify-center rounded-[8px] px-3 text-sm font-semibold tabular-nums transition-colors",
    selected
      ? "bg-action text-white"
      : "bg-action-soft text-action-text hover:bg-action hover:text-white",
    className,
  );
}

export function SlotPill({
  href,
  label,
  selected,
  className,
  ariaLabel,
}: {
  href: string;
  label: string;
  selected?: boolean;
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-label={ariaLabel}
      aria-current={selected ? "true" : undefined}
      className={slotPillClass(selected, className)}
    >
      {label}
    </Link>
  );
}
