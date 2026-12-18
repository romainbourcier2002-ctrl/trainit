import { BadgeCheck, Star } from "lucide-react";
import { cn } from "@/lib/cn";

/** Ink, not green: green is kept for actions. */
export function VerifiedBadge({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1 text-[13px] font-medium text-ink", className)}>
      <BadgeCheck className="size-4" strokeWidth={1.75} aria-hidden />
      Diplôme vérifié
    </span>
  );
}

/** One yellow star, the rating and the number of reviews (Romain's spec). */
export function Rating({
  value,
  count,
  className,
}: {
  value: number | null;
  count: number;
  className?: string;
}) {
  if (!count || value === null) {
    return <span className={cn("text-[13px] text-muted", className)}>Nouveau sur TrainIT</span>;
  }
  return (
    <span className={cn("inline-flex items-center gap-1 text-[13px]", className)}>
      <Star className="size-4 fill-[#f5b301] text-[#f5b301]" strokeWidth={1.5} aria-hidden />
      <span className="font-semibold text-ink">{value.toFixed(1).replace(".", ",")}</span>
      <span className="text-muted">
        ({count} évaluation{count > 1 ? "s" : ""})
      </span>
    </span>
  );
}
