import { BadgeCheck, MapPin } from "lucide-react";
import Link from "next/link";
import type { PublicCoach } from "@/lib/data/coaches";
import { sportLabel } from "@/lib/content/sports";
import { formatEuros } from "@/lib/pricing";
import { Photo } from "@/components/ui/photo";

export function VerifiedBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-[6px] bg-club-soft px-2 py-1 text-xs font-semibold text-club">
      <BadgeCheck className="size-3.5" strokeWidth={2} aria-hidden />
      Diplôme vérifié
    </span>
  );
}

/** Search result card, Planity style: photo, essentials, price. */
export function CoachCard({ coach }: { coach: PublicCoach }) {
  const name = coach.first_name ?? coach.headline ?? "Coach TrainIT";
  return (
    <article className="relative grid gap-5 rounded-[12px] border border-line bg-white p-4 transition-colors hover:border-line-strong sm:grid-cols-[180px_minmax(0,1fr)]">
      <Photo className="aspect-square" alt={`Photo de ${name}`} sizes="180px" />
      <div className="flex flex-col gap-2 py-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-xl font-semibold">
            <Link href={`/coachs/${coach.slug}`} className="after:absolute after:inset-0 hover:underline">
              {name}
            </Link>
          </h3>
          <VerifiedBadge />
        </div>
        {coach.headline ? <p className="text-[15px] text-body">{coach.headline}</p> : null}
        <p className="text-[15px] text-muted">{coach.sports.map(sportLabel).join(" · ")}</p>
        <p className="flex items-center gap-1.5 text-[15px] text-muted">
          <MapPin className="size-4" strokeWidth={1.5} aria-hidden />
          {coach.city}
        </p>
        {coach.starting_price_cents !== null ? (
          <p className="mt-auto pt-2 text-[15px]">
            À partir de <strong className="text-lg">{formatEuros(coach.starting_price_cents)}</strong>
            <span className="text-muted"> la séance</span>
          </p>
        ) : null}
      </div>
    </article>
  );
}
