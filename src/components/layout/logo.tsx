import Link from "next/link";
import { cn } from "@/lib/cn";

/** "TrainIT" with "IT" in the action green (a lighter green on dark). */
export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link
      href="/"
      aria-label="TrainIT, accueil"
      className={cn(
        "inline-flex shrink-0 items-center text-[22px] font-bold tracking-[-0.03em]",
        tone === "light" ? "text-white" : "text-ink",
        className,
      )}
    >
      Train<span className={tone === "light" ? "text-[#6fcf9e]" : "text-action"}>IT</span>
    </Link>
  );
}
