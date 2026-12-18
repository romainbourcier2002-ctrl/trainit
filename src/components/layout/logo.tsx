import Link from "next/link";

export function Logo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2" aria-label="TrainIT, accueil">
      <span
        className={
          inverted
            ? "grid size-8 place-items-center rounded-lg bg-white text-sm font-bold text-brand-700"
            : "grid size-8 place-items-center rounded-lg bg-brand-600 text-sm font-bold text-white"
        }
      >
        T
      </span>
      <span className={inverted ? "text-lg font-bold text-white" : "text-lg font-bold text-ink"}>
        Train<span className={inverted ? "text-brand-200" : "text-brand-600"}>IT</span>
      </span>
    </Link>
  );
}
