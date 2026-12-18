import { BadgeCheck, MapPin } from "lucide-react";
import Link from "next/link";
import type { PublicCoach } from "@/lib/data/coaches";
import { sportLabel } from "@/lib/content/sports";
import { formatEuros } from "@/lib/pricing";

export function CoachCard({ coach }: { coach: PublicCoach }) {
  return (
    <Link
      href={`/coachs/${coach.slug}`}
      className="group flex flex-col rounded-2xl border border-line bg-white p-5 transition hover:border-brand-300 hover:shadow-lg hover:shadow-brand-900/5"
    >
      <div className="flex items-start gap-4">
        <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-brand-100 text-lg font-bold text-brand-700">
          {(coach.first_name ?? coach.slug).charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 font-semibold group-hover:text-brand-700">
            <span className="truncate">{coach.first_name ?? coach.headline ?? "Coach TrainIT"}</span>
            <BadgeCheck className="size-4 shrink-0 text-brand-600" aria-label="Diplômes vérifiés" />
          </div>
          <div className="mt-1 flex items-center gap-1 text-sm text-muted">
            <MapPin className="size-3.5" aria-hidden />
            {coach.city}
          </div>
        </div>
        {coach.starting_price_cents !== null ? (
          <div className="text-right">
            <div className="text-xs text-muted">dès</div>
            <div className="font-bold">{formatEuros(coach.starting_price_cents)}</div>
          </div>
        ) : null}
      </div>
      {coach.headline ? <p className="mt-4 line-clamp-2 text-sm text-muted">{coach.headline}</p> : null}
      <ul className="mt-4 flex flex-wrap gap-1.5">
        {coach.sports.slice(0, 4).map((sport) => (
          <li key={sport} className="rounded-full bg-surface px-2.5 py-1 text-xs font-medium">
            {sportLabel(sport)}
          </li>
        ))}
      </ul>
    </Link>
  );
}
