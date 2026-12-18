import { placeLabel } from "@/lib/data/place";
import { MapPin } from "lucide-react";
import Link from "next/link";
import { Rating, VerifiedBadge } from "@/components/ui/badges";
import { Photo } from "@/components/ui/photo";
import { SlotPill } from "@/components/ui/slot-pill";
import { sportLabel } from "@/lib/content/sports";
import type { CoachSummary, Slot } from "@/lib/data/types";
import { LOCATION_LABELS } from "@/lib/data/types";
import { formatEuros } from "@/lib/pricing";
import { formatHour, parisDay, relativeDayLabel } from "@/lib/time/paris";

export function bookingHref(slug: string, slotId?: string) {
  return slotId ? `/reserver/${slug}?creneau=${encodeURIComponent(slotId)}` : `/reserver/${slug}`;
}

/** Groups slots by Paris day, keeping the first `days` days that have slots. */
export function slotsByDay(slots: Slot[], days: number, perDay: number) {
  const groups = new Map<string, Slot[]>();
  for (const slot of slots) {
    const day = parisDay(new Date(slot.startsAt));
    if (!groups.has(day)) {
      if (groups.size === days) break;
      groups.set(day, []);
    }
    const list = groups.get(day)!;
    if (list.length < perDay) list.push(slot);
  }
  return [...groups.entries()];
}

function CoachPhoto({ coach, className, sizes }: { coach: CoachSummary; className: string; sizes: string }) {
  if (coach.photoUrl) {
    return (
      <Photo
        src={coach.photoUrl}
        alt={`Photo de ${coach.name}`}
        position={coach.photoPosition}
        className={className}
        sizes={sizes}
      />
    );
  }
  const initials = coach.name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
  return (
    <div className={`${className} grid place-items-center rounded-[12px] bg-linen text-3xl font-semibold text-muted`}>
      {initials}
    </div>
  );
}

function Essentials({ coach }: { coach: CoachSummary }) {
  return (
    <>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <h3 className="text-xl font-semibold">
          <Link href={`/coachs/${coach.slug}`} className="hover:underline">
            {coach.name}
          </Link>
        </h3>
        <VerifiedBadge />
      </div>
      {coach.mainSport ? (
        <p className="text-[15px] font-semibold text-ink">
          Coach {sportLabel(coach.mainSport).toLowerCase()}
          {coach.sports.length > 1 ? (
            <span className="font-normal text-muted">
              {" · "}
              {coach.sports
                .filter((sport) => sport !== coach.mainSport)
                .map(sportLabel)
                .join(", ")}
            </span>
          ) : null}
        </p>
      ) : null}
      <Rating value={coach.rating} count={coach.reviewCount} />
      <p className="flex items-center gap-1.5 text-sm text-muted">
        <MapPin className="size-4 shrink-0" strokeWidth={1.5} aria-hidden />
        {placeLabel(coach)}
        {coach.locationTypes.length ? ` · ${coach.locationTypes.map((type) => LOCATION_LABELS[type]).join(", ")}` : ""}
      </p>
    </>
  );
}

/** Search result: photo, essentials and the next slots, bookable in one click. */
export function CoachCard({ coach, today }: { coach: CoachSummary; today: string }) {
  const days = slotsByDay(coach.slots, 3, 3);
  return (
    <article className="grid gap-6 rounded-[12px] border border-line bg-white p-5 lg:grid-cols-[160px_minmax(0,1fr)_300px]">
      <Link href={`/coachs/${coach.slug}`} tabIndex={-1} aria-hidden>
        <CoachPhoto coach={coach} className="aspect-square w-full" sizes="168px" />
      </Link>
      <div className="flex flex-col gap-2">
        <Essentials coach={coach} />
        {coach.headline ? <p className="mt-1 text-[15px] leading-relaxed text-body">{coach.headline}</p> : null}
        <div className="mt-auto flex items-end justify-between gap-4 pt-3">
          {coach.startingPriceCents !== null ? (
            <p className="text-[15px] text-body">
              À partir de <strong className="text-lg text-ink">{formatEuros(coach.startingPriceCents)}</strong>
            </p>
          ) : (
            <span />
          )}
          <Link href={`/coachs/${coach.slug}`} className="text-sm font-medium whitespace-nowrap text-ink underline underline-offset-4">
            Voir le profil
          </Link>
        </div>
      </div>
      <div className="border-line lg:border-l lg:pl-6">
        <p className="text-sm font-semibold text-ink">Prochains créneaux</p>
        {days.length ? (
          <div className="mt-3 grid grid-cols-3 gap-3">
            {days.map(([day, slots]) => (
              <div key={day} className="flex flex-col gap-2">
                <p className="text-xs font-medium text-muted first-letter:uppercase">{relativeDayLabel(day, today)}</p>
                {slots.map((slot) => (
                  <SlotPill
                    key={slot.id}
                    href={bookingHref(coach.slug, slot.id)}
                    label={formatHour(slot.startsAt)}
                    ariaLabel={`Réserver avec ${coach.name}, ${relativeDayLabel(day, today)} à ${formatHour(slot.startsAt)}`}
                    className="min-w-0 w-full"
                  />
                ))}
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-3 text-sm text-muted">Aucun créneau libre dans les 14 prochains jours.</p>
        )}
        {days.length ? (
          <Link
            href={bookingHref(coach.slug)}
            className="mt-4 inline-block text-sm font-semibold text-action-text underline underline-offset-4 hover:text-action-hover"
          >
            Voir tous les créneaux
          </Link>
        ) : null}
      </div>
    </article>
  );
}

/** Home page card: photo on top, essentials, the first day with free slots. */
export function CoachTile({ coach, today }: { coach: CoachSummary; today: string }) {
  const [first] = slotsByDay(coach.slots, 1, 3);
  return (
    <article className="flex flex-col rounded-[12px] border border-line bg-white p-3">
      <Link href={`/coachs/${coach.slug}`} tabIndex={-1} aria-hidden>
        <CoachPhoto coach={coach} className="aspect-[4/3] w-full" sizes="(min-width: 1024px) 280px, 50vw" />
      </Link>
      <div className="flex flex-1 flex-col gap-1.5 px-2 pt-4 pb-2">
        <Essentials coach={coach} />
        {coach.startingPriceCents !== null ? (
          <p className="text-sm text-body">
            À partir de <strong className="text-ink">{formatEuros(coach.startingPriceCents)}</strong>
          </p>
        ) : null}
        {first ? (
          <div className="mt-auto pt-3">
            <p className="text-xs font-medium text-muted">{relativeDayLabel(first[0], today)}</p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {first[1].map((slot) => (
                <SlotPill
                  key={slot.id}
                  href={bookingHref(coach.slug, slot.id)}
                  label={formatHour(slot.startsAt)}
                  ariaLabel={`Réserver avec ${coach.name}, ${relativeDayLabel(first[0], today)} à ${formatHour(slot.startsAt)}`}
                  className="min-w-0"
                />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </article>
  );
}
