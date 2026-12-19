import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { bookingHref } from "@/components/coach-card";
import { DemoNotice } from "@/components/demo-notice";
import { PhotoGallery } from "@/components/photo-gallery";
import { ShareButton } from "@/components/share-button";
import { cn } from "@/lib/cn";
import { sportLabel } from "@/lib/content/sports";
import { getCoachProfile, isDemoMode } from "@/lib/data/coaches";
import { placeLabel } from "@/lib/data/place";
import type { CoachProfile } from "@/lib/data/types";
import { LOCATION_LABELS } from "@/lib/data/types";
import { formatEuros, packDetails } from "@/lib/pricing";
import { addDays, formatClock, formatLongDate, parisDay, relativeDayLabel } from "@/lib/time/paris";

export const metadata: Metadata = { title: "Coach sportif à Bordeaux" };

const wrap = "mx-auto w-full max-w-[1280px] px-5 sm:px-10";

export default function CoachProfilePage({ params }: PageProps<"/coachs/[slug]">) {
  return (
    <Suspense
      fallback={
        <div className={`${wrap} pt-5`}>
          <div className="h-[428px] animate-pulse rounded-[14px] bg-linen" />
        </div>
      }
    >
      <Profile params={params} />
    </Suspense>
  );
}

async function Profile({ params }: Pick<PageProps<"/coachs/[slug]">, "params">) {
  const { slug } = await params;
  const coach = await getCoachProfile(slug);
  if (!coach) notFound();
  const today = parisDay(new Date());
  const sport = coach.mainSport ? sportLabel(coach.mainSport) : null;

  return (
    <>
      <div className={`${wrap} pt-5`}>
        <nav aria-label="Fil d'Ariane" className="mb-3.5 text-[13px] text-muted">
          <Link href="/" className="underline">
            Accueil
          </Link>
          {" › "}
          <Link href={coach.mainSport ? `/coachs?sport=${coach.mainSport}` : "/coachs"} className="underline">
            {sport ? `${sport} à Bordeaux` : "Coachs à Bordeaux"}
          </Link>
          {" › "}
          {coach.name}
        </nav>
        <Mosaic coach={coach} />
      </div>

      <div className={`${wrap} flex flex-wrap items-start gap-14 pt-8 pb-20`}>
        <div className="flex min-w-0 flex-[999_1_600px] flex-col gap-12">
          <Identity coach={coach} />
          <Services coach={coach} />
          {coach.bio ? (
            <Section title="À propos">
              <p className="mb-3 max-w-[680px] whitespace-pre-line text-body">{coach.bio}</p>
              {coach.audiences?.length ? (
                <ul className="flex flex-wrap gap-2">
                  {coach.audiences.map((item) => (
                    <li key={item} className="rounded-full border border-line-strong px-3 py-1.5 text-sm">
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
            </Section>
          ) : null}
          <Diplomas coach={coach} />
          <Places coach={coach} />
          <Reviews coach={coach} />
          <Section title="Annulation">
            <p className="text-body">
              Gratuite jusqu&apos;à {coach.cancellationHours} h avant la séance, remboursement intégral. Ensuite, la
              séance est due.
            </p>
          </Section>
          {isDemoMode() ? <DemoNotice /> : null}
        </div>
        <BookingColumn coach={coach} today={today} />
      </div>
    </>
  );
}

/** Main photo plus four, as on Planity's salon pages. */
function Mosaic({ coach }: { coach: CoachProfile }) {
  const extra = (coach.gallery ?? []).slice(0, 4);
  if (!coach.photoUrl) return null;
  if (extra.length < 4) {
    return (
      <div className="relative h-[320px] overflow-hidden rounded-[14px] bg-stone sm:w-[420px]">
        <Image
          src={coach.photoUrl}
          alt={`${coach.name}`}
          fill
          priority
          sizes="420px"
          className="object-cover"
          style={{ objectPosition: coach.photoPosition }}
        />
      </div>
    );
  }
  return (
    <div className="grid grid-cols-[2fr_1fr_1fr] grid-rows-[210px_210px] gap-2 overflow-hidden rounded-[14px]">
      <div className="relative row-span-2 bg-stone">
        <Image
          src={coach.photoUrl}
          alt={`${coach.name}`}
          fill
          priority
          sizes="(min-width: 1280px) 600px, 50vw"
          className="object-cover"
          style={{ objectPosition: coach.photoPosition }}
        />
      </div>
      {extra.map((photo, index) => (
        <div key={photo.src} className="relative bg-stone">
          <Image
            src={photo.src}
            alt=""
            fill
            sizes="(min-width: 1280px) 300px, 25vw"
            className="object-cover"
            style={{ objectPosition: photo.position }}
          />
          {index === extra.length - 1 ? (
            <PhotoGallery name={coach.name} photos={allPhotos(coach)} className="absolute right-3.5 bottom-3.5" />
          ) : null}
        </div>
      ))}
    </div>
  );
}

function allPhotos(coach: CoachProfile) {
  return [
    { src: coach.photoUrl!, position: coach.photoPosition, alt: coach.name },
    ...(coach.gallery ?? []).map((photo, index) => ({
      ...photo,
      alt: `${coach.name}, photo ${index + 2}`,
    })),
  ];
}

function Identity({ coach }: { coach: CoachProfile }) {
  const specialities = coach.sports.slice(0, 2).map((item) => sportLabel(item).toLowerCase());
  const subtitle = [
    specialities.length ? `Coach ${specialities.join(" et ")}` : null,
    coach.yearsExperience ? `${coach.yearsExperience} ans d'expérience` : null,
  ]
    .filter(Boolean)
    .join(" · ");
  const badge = "flex items-center gap-1.5 rounded-[6px] bg-linen px-2.5 py-[5px] text-[13px] font-semibold";
  return (
    <div className="flex flex-wrap justify-between gap-4">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-[30px] leading-[1.15] font-semibold tracking-[-0.02em]">{coach.name}</h1>
        {subtitle ? <p className="text-base text-body">{subtitle}</p> : null}
        <p className="text-[15px]">
          {coach.reviewCount && coach.rating !== null ? (
            <>
              ★ <b>{coach.rating.toFixed(1).replace(".", ",")}</b> ·{" "}
              <a href="#avis" className="underline underline-offset-[3px]">
                {coach.reviewCount} avis
              </a>{" "}
              ·{" "}
            </>
          ) : (
            "Nouveau sur TrainIT · "
          )}
          {placeLabel(coach)}
        </p>
        <ul className="mt-1.5 flex flex-wrap gap-2">
          <li className={badge}>
            <svg
              aria-hidden
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#141414"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
            Diplôme vérifié
            {coach.diplomas[0] ? ` · ${coach.diplomas[0].title}` : ""}
          </li>
          {coach.insured ? <li className={badge}>Assurance RC Pro</li> : null}
          {coach.languages?.length ? <li className={badge}>{coach.languages.join(", ")}</li> : null}
        </ul>
      </div>
      <div className="flex items-start gap-2">
        <ShareButton
          title={`${coach.name} sur TrainIT`}
          className="flex min-h-11 items-center gap-2 rounded-[8px] border border-line-strong bg-white px-3.5 text-sm font-semibold hover:border-ink"
        />
      </div>
    </div>
  );
}

function Section({ title, id, children }: { title: string; id?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="mb-4 text-[22px] font-semibold tracking-[-0.01em]">{title}</h2>
      {children}
    </section>
  );
}

function durationLabel(minutes: number) {
  if (minutes % 60 === 0) return `${minutes / 60} h`;
  if (minutes > 60) return `${Math.floor(minutes / 60)} h ${minutes % 60}`;
  return `${minutes} min`;
}

const groupLabel = "text-xs font-bold tracking-[0.06em] text-muted";
const chooseButton =
  "rounded-[8px] bg-action px-5 py-[11px] text-sm font-semibold text-white transition-colors hover:bg-action-hover";

/** The list of sessions is the heart of the profile: one green "Choisir" each. */
function Services({ coach }: { coach: CoachProfile }) {
  return (
    <Section title="Réserver en ligne">
      <p className={groupLabel}>SÉANCES INDIVIDUELLES</p>
      <ul>
        {coach.services.map((service) => (
          <li key={service.id} className="flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-line py-4">
            <div className="flex flex-[1_1_260px] flex-col">
              <span className="text-base font-semibold">{service.title}</span>
              <span className="text-sm text-muted">{service.description ?? LOCATION_LABELS[service.locationType]}</span>
            </div>
            <span className="text-sm text-muted">{durationLabel(service.durationMinutes)}</span>
            <span className="min-w-14 text-right text-base font-semibold">{formatEuros(service.priceCents)}</span>
            <Link
              href={`/reserver/${coach.slug}?prestation=${service.id}`}
              aria-label={`Choisir ${service.title}, ${formatEuros(service.priceCents)}`}
              className={chooseButton}
            >
              Choisir
            </Link>
          </li>
        ))}
      </ul>
      {coach.packs.length ? <Packs coach={coach} /> : null}
    </Section>
  );
}

/** "Pack 10 séances de 1 h · Valable 4 mois · soit 50 € la séance" */
function Packs({ coach }: { coach: CoachProfile }) {
  return (
    <>
      <p className={`${groupLabel} mt-7`}>PACKS</p>
      <ul>
        {coach.packs.map((pack) => {
          const service = coach.services.find((item) => item.id === pack.serviceId);
          return (
            <li key={pack.id} className="flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-line py-4">
              <div className="flex flex-[1_1_260px] flex-col">
                <span className="text-base font-semibold">{pack.title}</span>
                <span className="text-sm text-muted">{packDetails(pack)}</span>
              </div>
              {service ? (
                <span className="text-sm text-muted">
                  {pack.sessionCount} × {durationLabel(service.durationMinutes)}
                </span>
              ) : null}
              <span className="min-w-14 text-right text-base font-semibold">{formatEuros(pack.priceCents)}</span>
              <Link
                href={`/reserver/${coach.slug}?pack=${pack.id}`}
                aria-label={`Choisir ${pack.title}, ${formatEuros(pack.priceCents)}`}
                className={chooseButton}
              >
                Choisir
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}

function Diplomas({ coach }: { coach: CoachProfile }) {
  return (
    <Section title="Diplômes et certifications">
      {coach.diplomas.length ? (
        <ul className="border-b border-line">
          {coach.diplomas.map((diploma, index) => (
            <li key={diploma.title} className="flex flex-wrap justify-between gap-3 border-t border-line py-3">
              <span>{diploma.title}</span>
              <span className="text-sm text-muted">
                {[diploma.year, index === 0 ? "vérifié par TrainIT" : diploma.issuer].filter(Boolean).join(" · ")}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-body">Diplôme contrôlé par TrainIT avant la publication du profil.</p>
      )}
    </Section>
  );
}

function Places({ coach }: { coach: CoachProfile }) {
  const places = coach.places?.length
    ? coach.places
    : coach.locationTypes.map((type) => ({ type, detail: placeLabel(coach) }));
  return (
    <Section title="Où ont lieu les séances">
      <div className="flex flex-wrap items-stretch gap-6">
        <div aria-hidden className="relative min-h-[180px] flex-[1_1_280px] overflow-hidden rounded-[12px] bg-map">
          <span className="absolute top-[20%] left-[30%] size-[130px] rounded-full border-[1.5px] border-action bg-[rgb(23_128_79/0.12)]" />
          <span className="absolute top-[calc(20%+58px)] left-[calc(30%+58px)] size-3.5 rounded-full border-[3px] border-white bg-ink" />
        </div>
        <ul className="flex flex-[1_1_260px] flex-col gap-2.5 text-[15px]">
          {places.map((place) => (
            <li key={`${place.type}-${place.detail}`}>
              <b>{LOCATION_LABELS[place.type]}</b> · {place.detail}
            </li>
          ))}
          <li className="text-sm text-muted">L&apos;adresse exacte est donnée après la réservation.</li>
        </ul>
      </div>
    </Section>
  );
}

const CRITERIA = [
  { key: "pedagogy", label: "Pédagogie" },
  { key: "punctuality", label: "Ponctualité" },
  { key: "listening", label: "Écoute" },
  { key: "results", label: "Résultats" },
] as const;

const decimal = (value: number) => value.toFixed(1).replace(".", ",");
const firstName = (name: string) => name.split(/\s+/)[0];

function Reviews({ coach }: { coach: CoachProfile }) {
  if (!coach.reviewCount || coach.rating === null) {
    return (
      <Section title="Avis" id="avis">
        <p className="text-body">
          {firstName(coach.name)} vient d&apos;arriver sur TrainIT. Les avis apparaîtront après ses premières séances.
        </p>
      </Section>
    );
  }
  return (
    <Section title="Avis" id="avis">
      <div className="mb-2 flex flex-wrap items-center gap-10">
        <div className="flex flex-col">
          <span className="text-[48px] leading-none font-semibold tracking-[-0.02em]">{decimal(coach.rating)}</span>
          <span className="mt-1.5 text-sm text-muted">{coach.reviewCount} avis de sportifs ayant réservé</span>
        </div>
        {coach.ratingDetails ? (
          <dl className="grid max-w-[380px] flex-[1_1_280px] grid-cols-[96px_minmax(0,1fr)_32px] items-center gap-x-3.5 gap-y-2.5">
            {CRITERIA.map(({ key, label }) => {
              const value = coach.ratingDetails![key];
              return (
                <div key={key} className="contents">
                  <dt className="text-sm">{label}</dt>
                  <dd className="relative h-1.5 overflow-hidden rounded-[3px] bg-line">
                    <span
                      className="absolute inset-y-0 left-0 rounded-[3px] bg-ink"
                      style={{ width: `${(value / 5) * 100}%` }}
                    />
                  </dd>
                  <dd className="text-sm font-semibold">{decimal(value)}</dd>
                </div>
              );
            })}
          </dl>
        ) : null}
      </div>
      <ReviewList coach={coach} reviews={coach.reviews.slice(0, SHOWN_REVIEWS)} />
      {coach.reviews.length > SHOWN_REVIEWS ? (
        <details className="group">
          <summary className="mt-4 inline-block cursor-pointer list-none text-[15px] font-semibold underline underline-offset-4 group-open:hidden [&::-webkit-details-marker]:hidden">
            Afficher plus d&apos;avis
          </summary>
          <ReviewList coach={coach} reviews={coach.reviews.slice(SHOWN_REVIEWS)} />
        </details>
      ) : null}
      <p className="mt-4 text-sm text-muted">
        Seuls les sportifs dont la séance a été validée par code peuvent laisser un avis.
      </p>
    </Section>
  );
}

const SHOWN_REVIEWS = 3;

function ReviewList({ coach, reviews }: { coach: CoachProfile; reviews: CoachProfile["reviews"] }) {
  return (
    <ul>
      {reviews.map((review) => (
        <li key={review.id} className="border-b border-line py-[18px]">
          <div className="flex flex-wrap justify-between gap-3">
            <span className="text-[15px]">
              <b>{review.authorName}</b>
              {review.serviceTitle ? <span className="text-muted"> · {review.serviceTitle}</span> : null}
            </span>
            <span className="text-[13px] text-muted">
              ★ {decimal(review.rating).replace(",0", "")} ·{" "}
              {new Intl.DateTimeFormat("fr-FR", {
                month: "long",
                year: "numeric",
              }).format(new Date(review.createdAt))}
            </span>
          </div>
          {review.comment ? <p className="mt-1.5 text-body">{review.comment}</p> : null}
          {coach.replies?.[review.id] ? (
            <div className="mt-2 rounded-[8px] bg-linen px-3.5 py-3 text-sm">
              <b>Réponse de {firstName(coach.name)}</b>
              <p className="text-body">{coach.replies[review.id]}</p>
            </div>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

/** "Demain, mardi 22 décembre" */
function dayTitle(iso: string, today: string) {
  const day = parisDay(new Date(iso));
  const long = formatLongDate(iso);
  if (day === today || day === addDays(today, 1)) return `${relativeDayLabel(day, today)}, ${long}`;
  return long.charAt(0).toUpperCase() + long.slice(1);
}

/**
 * Sticky column (decision 2 of the site plan): no full calendar, only the
 * next free day, three times and the green "Réserver une séance".
 */
function BookingColumn({ coach, today }: { coach: CoachProfile; today: string }) {
  const next = coach.slots[0];
  const nextDay = next ? parisDay(new Date(next.startsAt)) : null;
  const times = next ? coach.slots.filter((slot) => parisDay(new Date(slot.startsAt)) === nextDay).slice(0, 3) : [];
  const home = coach.places?.find((place) => place.type === "domicile");
  return (
    <aside className="sticky top-24 flex max-w-[400px] flex-[1_1_340px] flex-col gap-3.5 rounded-[14px] border border-line p-6 shadow-[0_6px_24px_rgb(20_20_20/0.06)]">
      {next ? (
        <>
          <span className="text-sm text-muted">Prochaine disponibilité</span>
          <span className="-mt-2 text-xl font-semibold">{dayTitle(next.startsAt, today)}</span>
          <div className="grid grid-cols-3 gap-2">
            {times.map((slot) => (
              <Link
                key={slot.id}
                href={bookingHref(coach.slug, slot.id)}
                aria-label={`Réserver à ${formatClock(slot.startsAt)}`}
                className="flex h-[42px] items-center justify-center rounded-[8px] border border-action text-[15px] font-semibold text-action-text tabular-nums transition-colors hover:bg-action hover:text-white"
              >
                {formatClock(slot.startsAt)}
              </Link>
            ))}
          </div>
        </>
      ) : (
        <span className="text-sm text-muted">Aucun créneau libre dans les 14 prochains jours.</span>
      )}
      <Link
        href={bookingHref(coach.slug)}
        className={cn(
          "rounded-[8px] bg-action px-5 py-[15px] text-center text-base font-semibold text-white transition-colors hover:bg-action-hover",
        )}
      >
        Réserver une séance
      </Link>
      <span className="text-center text-[13px] text-muted">Paiement conservé par TrainIT jusqu&apos;à la séance</span>
      {coach.openingHours?.length ? (
        <div className="flex flex-col gap-1.5 border-t border-line pt-4 text-sm">
          <span className="text-[15px] font-semibold">Horaires</span>
          {coach.openingHours.map((row) => (
            <div key={row.label} className="flex justify-between gap-4">
              <span>{row.label}</span>
              <span className="text-body">{row.value}</span>
            </div>
          ))}
        </div>
      ) : null}
      <div className="flex flex-col gap-1 border-t border-line pt-4 text-sm">
        <span className="text-[15px] font-semibold">{placeLabel(coach)}</span>
        {home ? <span className="text-body">Se déplace à domicile : {home.detail}</span> : null}
      </div>
    </aside>
  );
}
