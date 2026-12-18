import { ArrowUpRight, BadgeCheck, MapPin } from "lucide-react";
import Link from "next/link";
import type { PublicCoach } from "@/lib/data/coaches";
import { sportLabel } from "@/lib/content/sports";
import { formatEuros } from "@/lib/pricing";

export function CoachAvatar({ name, size = "md" }: { name: string; size?: "md" | "lg" }) {
  const initials = name.slice(0, 2).toUpperCase();
  return (
    <span
      className={
        size === "lg"
          ? "grid size-24 shrink-0 place-items-center rounded-[2rem] bg-[conic-gradient(from_200deg,#d4ff3f,#8fb8ff,#ff6b4a,#d4ff3f)] p-1"
          : "grid size-14 shrink-0 place-items-center rounded-2xl bg-[conic-gradient(from_200deg,#d4ff3f,#8fb8ff,#ff6b4a,#d4ff3f)] p-0.5"
      }
    >
      <span
        className={
          size === "lg"
            ? "grid size-full place-items-center rounded-[1.75rem] bg-ink font-display text-3xl font-extrabold text-lime"
            : "grid size-full place-items-center rounded-[0.9rem] bg-ink font-display text-lg font-extrabold text-lime"
        }
      >
        {initials}
      </span>
    </span>
  );
}

export function CoachCard({ coach }: { coach: PublicCoach }) {
  const name = coach.first_name ?? coach.headline ?? "Coach TrainIT";
  return (
    <Link
      href={`/coachs/${coach.slug}`}
      className="group flex flex-col rounded-4xl bg-card p-6 ring-1 ring-line transition hover:-translate-y-1 hover:shadow-xl hover:ring-ink"
    >
      <div className="flex items-start gap-4">
        <CoachAvatar name={coach.first_name ?? coach.slug} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 font-display text-lg font-bold">
            <span className="truncate">{name}</span>
            <BadgeCheck className="size-5 shrink-0 fill-lime text-ink" aria-label="Diplômes vérifiés" />
          </div>
          <div className="mt-1 flex items-center gap-1 text-sm text-muted">
            <MapPin className="size-3.5" aria-hidden />
            {coach.city}
          </div>
        </div>
        <ArrowUpRight className="size-5 opacity-30 transition group-hover:opacity-100" aria-hidden />
      </div>
      {coach.headline ? <p className="mt-4 line-clamp-2 text-sm text-muted">{coach.headline}</p> : null}
      <ul className="mt-4 flex flex-wrap gap-1.5">
        {coach.sports.slice(0, 4).map((sport) => (
          <li key={sport} className="rounded-full bg-paper px-3 py-1 text-xs font-medium">
            {sportLabel(sport)}
          </li>
        ))}
      </ul>
      {coach.starting_price_cents !== null ? (
        <div className="mt-5 flex items-baseline gap-1 border-t border-line pt-4">
          <span className="text-sm text-muted">dès</span>
          <span className="font-display text-2xl font-extrabold">{formatEuros(coach.starting_price_cents)}</span>
          <span className="text-sm text-muted">/ séance</span>
        </div>
      ) : null}
    </Link>
  );
}
