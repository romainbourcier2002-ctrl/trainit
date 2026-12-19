import Link from "next/link";
import { Photo } from "@/components/ui/photo";
import { cn } from "@/lib/cn";
import { sportLabel } from "@/lib/content/sports";
import type { CoachSummary, Slot } from "@/lib/data/types";
import { formatEuros } from "@/lib/pricing";
import { addDays, formatClock, formatDayNumber, formatWeekday, parisDay, parisHour, relativeDayLabel } from "@/lib/time/paris";

export function bookingHref(slug: string, slotId?: string) {
  return slotId ? `/reserver/${slug}?creneau=${encodeURIComponent(slotId)}` : `/reserver/${slug}`;
}

const FORMAT_PHRASES: Record<string, string> = {
  domicile: "à domicile",
  salle: "en salle",
  exterieur: "en extérieur",
  visio: "en visio",
};

/** "à domicile ou en salle" */
export function formatsPhrase(types: string[]): string {
  const words = types.map((type) => FORMAT_PHRASES[type]).filter(Boolean);
  if (words.length <= 1) return words.join("");
  return `${words.slice(0, -1).join(", ")} ou ${words.at(-1)}`;
}

/** "Rating 4,9 (32)" in one line, or "Nouveau" for a coach without reviews. */
export function RatingLine({ coach, long }: { coach: CoachSummary; long?: boolean }) {
  if (!coach.reviewCount || coach.rating === null) {
    return <span className="text-sm text-muted">Nouveau sur TrainIT</span>;
  }
  const value = coach.rating.toFixed(1).replace(".", ",");
  return (
    <span className="text-sm whitespace-nowrap">
      <span aria-hidden>★ </span>
      <span className="sr-only">Note </span>
      {value}{" "}
      <span className="text-muted">{long ? `· ${coach.reviewCount} avis` : `(${coach.reviewCount})`}</span>
    </span>
  );
}

function CoachPhoto({ coach, className, sizes }: { coach: CoachSummary; className: string; sizes: string }) {
  if (coach.photoUrl) {
    return (
      <Photo
        src={coach.photoUrl}
        alt={`Photo de ${coach.name}`}
        position={coach.photoPosition}
        className={cn("rounded-[10px]", className)}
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
    <div className={cn("grid place-items-center rounded-[10px] bg-linen text-3xl font-semibold text-muted", className)}>
      {initials}
    </div>
  );
}

/** "Demain 7:00" for the next free slot. */
function nextSlotLabel(slot: Slot, today: string) {
  const day = parisDay(new Date(slot.startsAt));
  const label =
    day === today || day === addDays(today, 1)
      ? relativeDayLabel(day, today)
      : day <= addDays(today, 6)
        ? formatWeekday(day).replace(/^./, (letter) => letter.toUpperCase())
        : `${formatWeekday(day)} ${formatDayNumber(day)}`.replace(/^./, (letter) => letter.toUpperCase());
  return `${label} ${formatClock(slot.startsAt)}`;
}

/** Home page card: photo, name, rating, speciality, price and the next slot. */
export function CoachTile({ coach, today }: { coach: CoachSummary; today: string }) {
  const next = coach.slots[0];
  return (
    <article className="flex flex-col gap-1.5">
      <Link href={`/coachs/${coach.slug}`} tabIndex={-1} aria-hidden className="mb-1.5">
        <CoachPhoto coach={coach} className="aspect-[4/3] w-full" sizes="(min-width: 1280px) 290px, 50vw" />
      </Link>
      <div className="flex justify-between gap-2">
        <h3 className="text-base font-semibold">
          <Link href={`/coachs/${coach.slug}`} className="hover:underline">
            {coach.name}
          </Link>
        </h3>
        <RatingLine coach={coach} />
      </div>
      <p className="text-sm text-muted">
        {[coach.mainSport ? sportLabel(coach.mainSport) : null, coach.neighborhood ?? coach.city].filter(Boolean).join(" · ")}
      </p>
      <div className="mt-1 flex items-center justify-between gap-2">
        {coach.startingPriceCents !== null ? (
          <span className="text-sm">
            dès <b>{formatEuros(coach.startingPriceCents)}</b>
          </span>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={bookingHref(coach.slug, next.id)}
            aria-label={`Réserver avec ${coach.name}, ${nextSlotLabel(next, today)}`}
            className="rounded-[6px] bg-action-soft px-2.5 py-1.5 text-[13px] font-semibold text-action-text transition-colors hover:bg-action hover:text-white"
          >
            {nextSlotLabel(next, today)}
          </Link>
        ) : null}
      </div>
    </article>
  );
}

const BANDS = [
  { label: "Matin", test: (hour: number) => hour < 12 },
  { label: "Midi", test: (hour: number) => hour >= 12 && hour < 15 },
  { label: "Soir", test: (hour: number) => hour >= 15 },
] as const;

function dayHeading(day: string, today: string) {
  if (day === today) return "Auj.";
  if (day === addDays(today, 1)) return "Demain";
  const weekday = formatWeekday(day);
  return `${weekday.charAt(0).toUpperCase()}${weekday.slice(1)}. ${Number(day.slice(8))}`;
}

/**
 * Three days by Matin / Midi / Soir (decision 1 of the site plan): each cell
 * shows the first free time of that part of the day, bookable in one click.
 */
export function SlotGrid({ coach, today }: { coach: CoachSummary; today: string }) {
  const days = [today, addDays(today, 1), addDays(today, 2)];
  const cells = BANDS.map((band) =>
    days.map((day) =>
      coach.slots.find((slot) => parisDay(new Date(slot.startsAt)) === day && band.test(parisHour(slot.startsAt))),
    ),
  );
  if (cells.every((row) => row.every((slot) => !slot))) {
    const next = coach.slots[0];
    return (
      <div className="flex flex-col gap-2 rounded-[8px] bg-linen p-4 text-sm">
        {next ? (
          <>
            <span className="text-muted">Prochaine disponibilité</span>
            <Link
              href={bookingHref(coach.slug, next.id)}
              className="self-start rounded-[6px] border border-action px-3 py-2 font-semibold text-action-text hover:bg-action hover:text-white"
            >
              {nextSlotLabel(next, today)}
            </Link>
          </>
        ) : (
          <span className="text-muted">Aucun créneau libre dans les 14 prochains jours.</span>
        )}
      </div>
    );
  }
  return (
    <div className="grid grid-cols-[48px_repeat(3,minmax(0,1fr))] items-center gap-1.5 text-xs">
      <span />
      {days.map((day) => (
        <span key={day} className="text-center font-semibold">
          {dayHeading(day, today)}
        </span>
      ))}
      {BANDS.map((band, row) => (
        <BandRow key={band.label} label={band.label} slots={cells[row]} coach={coach} days={days} today={today} />
      ))}
    </div>
  );
}

function BandRow({
  label,
  slots,
  coach,
  days,
  today,
}: {
  label: string;
  slots: (Slot | undefined)[];
  coach: CoachSummary;
  days: string[];
  today: string;
}) {
  return (
    <>
      <span className="text-muted">{label}</span>
      {slots.map((slot, index) =>
        slot ? (
          <Link
            key={slot.id}
            href={bookingHref(coach.slug, slot.id)}
            aria-label={`Réserver avec ${coach.name}, ${relativeDayLabel(days[index], today)} à ${formatClock(slot.startsAt)}`}
            className="flex h-9 items-center justify-center rounded-[6px] border border-action text-[13px] font-semibold text-action-text tabular-nums transition-colors hover:bg-action hover:text-white"
          >
            {formatClock(slot.startsAt)}
          </Link>
        ) : (
          <span
            key={days[index]}
            aria-label="Aucun créneau"
            className="flex h-9 items-center justify-center rounded-[6px] bg-linen text-[13px] text-[#8e887f]"
          >
            –
          </span>
        ),
      )}
    </>
  );
}

/** Search result: photo, essentials and the Matin / Midi / Soir grid. */
export function CoachCard({ coach, today }: { coach: CoachSummary; today: string }) {
  const place = [coach.neighborhood ?? coach.city, formatsPhrase(coach.locationTypes)].filter(Boolean).join(" · ");
  return (
    <article
      data-coach={coach.id}
      className="flex flex-wrap gap-5 rounded-[12px] border border-line bg-white p-4 transition-colors data-active:border-ink"
    >
      <Link href={`/coachs/${coach.slug}`} tabIndex={-1} aria-hidden className="shrink-0">
        <CoachPhoto coach={coach} className="size-[168px]" sizes="168px" />
      </Link>
      <div className="flex min-w-0 flex-[1_1_200px] flex-col gap-1">
        <h2 className="text-lg font-semibold">
          <Link href={`/coachs/${coach.slug}`} className="hover:underline">
            {coach.name}
          </Link>
        </h2>
        <RatingLine coach={coach} long />
        <p className="text-sm text-muted">{coach.sports.map(sportLabel).join(", ")}</p>
        <p className="text-sm text-muted">{place}</p>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          <span className="rounded-[5px] bg-linen px-2 py-[3px] text-xs font-semibold">Diplôme vérifié</span>
          {coach.insured ? <span className="rounded-[5px] bg-linen px-2 py-[3px] text-xs font-semibold">RC Pro</span> : null}
        </div>
        {coach.startingPriceCents !== null ? (
          <p className="mt-auto pt-2 text-sm">
            dès <b className="text-base">{formatEuros(coach.startingPriceCents)}</b> la séance
          </p>
        ) : null}
      </div>
      <div className="flex max-w-[280px] flex-[1_1_250px] flex-col gap-2.5">
        <SlotGrid coach={coach} today={today} />
        <Link href={`/coachs/${coach.slug}`} className="self-end text-sm font-medium underline underline-offset-4 hover:decoration-2">
          Voir le profil
        </Link>
      </div>
    </article>
  );
}
