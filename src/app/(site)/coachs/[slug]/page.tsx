import { placeLabel } from "@/lib/data/place";
import { BadgeCheck, Clock, MapPin, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { bookingHref } from "@/components/coach-card";
import { DemoNotice } from "@/components/demo-notice";
import { Rating, VerifiedBadge } from "@/components/ui/badges";
import { ButtonLink, buttonClass } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Photo } from "@/components/ui/photo";
import { SlotPill } from "@/components/ui/slot-pill";
import { sportLabel } from "@/lib/content/sports";
import { getCoachProfile, isDemoMode } from "@/lib/data/coaches";
import type { CoachProfile } from "@/lib/data/types";
import { LOCATION_LABELS } from "@/lib/data/types";
import { formatEuros } from "@/lib/pricing";
import { addDays, formatDayNumber, formatHour, formatWeekday, parisDay } from "@/lib/time/paris";

export const metadata: Metadata = { title: "Coach sportif à Bordeaux" };

export default function CoachProfilePage({ params }: PageProps<"/coachs/[slug]">) {
  return (
    <Container className="py-8">
      <Suspense fallback={<div className="h-[600px] animate-pulse rounded-[12px] bg-linen" />}>
        <Profile params={params} />
      </Suspense>
    </Container>
  );
}

async function Profile({ params }: Pick<PageProps<"/coachs/[slug]">, "params">) {
  const { slug } = await params;
  const coach = await getCoachProfile(slug);
  if (!coach) notFound();
  const today = parisDay(new Date());

  return (
    <>
      <nav aria-label="Fil d'Ariane" className="text-sm text-muted">
        <Link href="/coachs" className="hover:text-ink hover:underline">
          Coachs à Bordeaux
        </Link>
        {coach.mainSport ? (
          <>
            {" / "}
            <Link href={`/coachs?sport=${coach.mainSport}`} className="hover:text-ink hover:underline">
              {sportLabel(coach.mainSport)}
            </Link>
          </>
        ) : null}
        {" / "}
        <span className="text-ink">{coach.name}</span>
      </nav>
      {isDemoMode() ? <DemoNotice className="mt-4" /> : null}

      <header className="mt-6 grid gap-8 lg:grid-cols-[320px_minmax(0,1fr)]">
        {coach.photoUrl ? (
          <Photo
            src={coach.photoUrl}
            alt={`Photo de ${coach.name}`}
            position={coach.photoPosition}
            priority
            className="aspect-square"
            sizes="320px"
          />
        ) : (
          <div className="aspect-square rounded-[12px] bg-linen" />
        )}
        <div className="flex flex-col justify-center gap-3">
          <VerifiedBadge />
          <h1 className="text-[40px] leading-tight font-semibold">{coach.name}</h1>
          {coach.mainSport ? (
            <p className="text-lg font-semibold">Coach {sportLabel(coach.mainSport).toLowerCase()}</p>
          ) : null}
          {coach.headline ? <p className="max-w-xl text-lg text-body">{coach.headline}</p> : null}
          <Rating value={coach.rating} count={coach.reviewCount} className="text-[15px]" />
          <p className="flex items-center gap-1.5 text-[15px] text-body">
            <MapPin className="size-4" strokeWidth={1.5} aria-hidden />
            {placeLabel(coach)}
            {coach.yearsExperience ? ` · ${coach.yearsExperience} ans d'expérience` : ""}
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {coach.sports.map((sport) => (
              <span
                key={sport}
                className={
                  sport === coach.mainSport
                    ? "rounded-full bg-ink px-3 py-1 text-sm font-medium text-white"
                    : "rounded-full border border-line-strong px-3 py-1 text-sm text-body"
                }
              >
                {sportLabel(sport)}
              </span>
            ))}
          </div>
        </div>
      </header>

      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="grid content-start gap-12">
          <Section title="Prestations">
            <ul className="divide-y divide-line rounded-[12px] border border-line">
              {coach.services.map((service) => (
                <li key={service.id} className="flex items-center gap-6 p-5">
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">{service.title}</p>
                    {service.description ? <p className="mt-1 text-sm text-body">{service.description}</p> : null}
                    <p className="mt-2 flex items-center gap-3 text-sm text-muted">
                      <span className="flex items-center gap-1">
                        <Clock className="size-3.5" strokeWidth={1.75} aria-hidden />
                        {service.durationMinutes} min
                      </span>
                      <span>{LOCATION_LABELS[service.locationType]}</span>
                    </p>
                  </div>
                  <p className="text-lg font-semibold whitespace-nowrap">{formatEuros(service.priceCents)}</p>
                  <Link
                    href={`/reserver/${coach.slug}?prestation=${service.id}`}
                    className={buttonClass("outline", "sm")}
                  >
                    Choisir
                  </Link>
                </li>
              ))}
            </ul>
          </Section>

          {coach.bio ? (
            <Section title="À propos">
              <p className="max-w-2xl text-[17px] leading-relaxed whitespace-pre-line text-body">{coach.bio}</p>
            </Section>
          ) : null}

          <Section title="Diplômes vérifiés par TrainIT">
            {coach.diplomas.length ? (
              <ul className="grid gap-3 sm:grid-cols-2">
                {coach.diplomas.map((diploma) => (
                  <li key={diploma.title} className="flex gap-3 rounded-[12px] border border-line p-4">
                    <BadgeCheck className="mt-0.5 size-5 shrink-0" strokeWidth={1.5} aria-hidden />
                    <div>
                      <p className="font-semibold">{diploma.title}</p>
                      <p className="text-sm text-muted">
                        {[diploma.issuer, diploma.year].filter(Boolean).join(" · ")}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-body">Diplômes contrôlés par TrainIT avant la publication du profil.</p>
            )}
          </Section>

          <Section title="Lieux et formats">
            <ul className="flex flex-wrap gap-2">
              {coach.locationTypes.map((type) => (
                <li key={type} className="rounded-[8px] border border-line-strong px-4 py-2 text-[15px]">
                  {LOCATION_LABELS[type]}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-muted">
              Secteur : {placeLabel(coach)}. L&apos;adresse exacte est
              indiquée après la réservation.
            </p>
          </Section>

          <Reviews coach={coach} />
        </div>

        <BookingColumn coach={coach} today={today} />
      </div>
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-5 text-2xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}

const CRITERIA = [
  { key: "pedagogy", label: "Pédagogie" },
  { key: "punctuality", label: "Ponctualité" },
  { key: "listening", label: "Écoute" },
  { key: "results", label: "Résultats" },
] as const;

function Reviews({ coach }: { coach: CoachProfile }) {
  return (
    <Section title="Avis">
      {coach.reviewCount && coach.rating !== null ? (
        <>
          <div className="grid gap-6 rounded-[12px] border border-line p-6 sm:grid-cols-[160px_minmax(0,1fr)]">
            <div>
              <p className="text-[44px] leading-none font-semibold">{coach.rating.toFixed(1).replace(".", ",")}</p>
              <p className="mt-2 text-sm text-muted">{coach.reviewCount} évaluations</p>
            </div>
            {coach.ratingDetails ? (
              <dl className="grid gap-3">
                {CRITERIA.map(({ key, label }) => {
                  const value = coach.ratingDetails![key];
                  return (
                    <div key={key} className="grid grid-cols-[110px_minmax(0,1fr)_32px] items-center gap-3 text-sm">
                      <dt className="text-body">{label}</dt>
                      <dd className="h-1.5 rounded-full bg-linen">
                        <div className="h-full rounded-full bg-ink" style={{ width: `${(value / 5) * 100}%` }} />
                      </dd>
                      <dd className="text-right font-semibold">{value.toFixed(1).replace(".", ",")}</dd>
                    </div>
                  );
                })}
              </dl>
            ) : null}
          </div>
          <ul className="mt-6 grid gap-6">
            {coach.reviews.map((review) => (
              <li key={review.id} className="border-b border-line pb-6">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-semibold">{review.authorName}</p>
                  <p className="text-sm text-muted">
                    {new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric" }).format(new Date(review.createdAt))}
                  </p>
                </div>
                {review.comment ? <p className="mt-2 leading-relaxed text-body">{review.comment}</p> : null}
              </li>
            ))}
          </ul>
          <p className="text-sm text-muted">
            Seuls les sportifs ayant réalisé une séance validée par code peuvent laisser un avis.
          </p>
        </>
      ) : (
        <p className="text-body">
          Ce coach vient d&apos;arriver sur TrainIT. Les avis apparaîtront après ses premières séances.
        </p>
      )}
    </Section>
  );
}

/** Sticky booking column, Planity style: the only green on arrival. */
function BookingColumn({ coach, today }: { coach: CoachProfile; today: string }) {
  const days = Array.from({ length: 5 }, (_, index) => addDays(today, index));
  return (
    <aside className="self-start rounded-[12px] border border-line bg-white p-6 shadow-[0_8px_24px_rgb(20_20_20/0.06)] lg:sticky lg:top-24">
      <p className="text-sm text-muted">
        À partir de{" "}
        <strong className="text-xl text-ink">
          {coach.startingPriceCents !== null ? formatEuros(coach.startingPriceCents) : "—"}
        </strong>
      </p>
      <h2 className="mt-4 text-lg font-semibold">Prochains créneaux</h2>
      <div className="mt-4 grid grid-cols-5 gap-2">
        {days.map((day) => {
          const slots = coach.slots.filter((slot) => parisDay(new Date(slot.startsAt)) === day).slice(0, 4);
          return (
            <div key={day} className="flex flex-col gap-2">
              <p className="text-center text-xs leading-tight">
                <span className="block font-semibold text-ink first-letter:uppercase">{formatWeekday(day)}</span>
                <span className="text-muted">{formatDayNumber(day)}</span>
              </p>
              {slots.length ? (
                slots.map((slot) => (
                  <SlotPill
                    key={slot.id}
                    href={bookingHref(coach.slug, slot.id)}
                    label={formatHour(slot.startsAt)}
                    ariaLabel={`Réserver le ${formatWeekday(day)} ${formatDayNumber(day)} à ${formatHour(slot.startsAt)}`}
                    className="h-9 min-w-0 px-1 text-[13px]"
                  />
                ))
              ) : (
                <span className="grid h-9 place-items-center text-sm text-line-strong">—</span>
              )}
            </div>
          );
        })}
      </div>
      <ButtonLink href={bookingHref(coach.slug)} size="lg" className="mt-6 w-full">
        Réserver
      </ButtonLink>
      <ul className="mt-5 grid gap-2.5 text-sm text-body">
        <li className="flex gap-2">
          <ShieldCheck className="size-4 shrink-0 text-ink" strokeWidth={1.75} aria-hidden />
          Paiement conservé jusqu&apos;à la fin de la séance
        </li>
        <li className="flex gap-2">
          <Clock className="size-4 shrink-0 text-ink" strokeWidth={1.75} aria-hidden />
          Annulation gratuite jusqu&apos;à {coach.cancellationHours} h avant
        </li>
      </ul>
    </aside>
  );
}
