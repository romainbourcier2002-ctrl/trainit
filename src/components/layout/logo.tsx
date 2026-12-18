import Link from "next/link";
import { cn } from "@/lib/cn";

/** Wordmark: "train" + a lime "it" block, like a rep counter. */
export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <Link
      href="/"
      aria-label="TrainIT, accueil"
      className={cn(
        "inline-flex items-center font-display text-[22px] font-extrabold leading-none",
        tone === "light" ? "text-white" : "text-ink",
        className,
      )}
    >
      train
      <span className="ml-0.5 rounded-md bg-lime px-1.5 py-0.5 text-ink">IT</span>
    </Link>
  );
}
