import Link from "next/link";
import { cn } from "@/lib/cn";

export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link
      href="/"
      aria-label="TrainIT, accueil"
      className={cn(
        "inline-flex items-center gap-2 text-[22px] font-bold tracking-[-0.03em]",
        tone === "light" ? "text-white" : "text-ink",
        className,
      )}
    >
      <span aria-hidden className={cn("size-2.5 rounded-[3px]", tone === "light" ? "bg-white" : "bg-club")} />
      trainit
    </Link>
  );
}
