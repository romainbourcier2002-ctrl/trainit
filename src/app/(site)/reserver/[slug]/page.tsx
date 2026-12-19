import { placeLabel } from "@/lib/data/place";
import { CalendarDays, ChevronLeft, ChevronRight, Clock, MapPin, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { SignInForm } from "@/app/(auth)/connexion/sign-in-form";
import { SignUpForm } from "@/app/(auth)/inscription/sign-up-form";
import { DemoNotice } from "@/components/demo-notice";
import { Photo } from "@/components/ui/photo";
import { SlotPill } from "@/components/ui/slot-pill";
import { getCurrentUser } from "@/lib/auth";
import { cn } from "@/lib/cn";
import { getCoachProfile, isDemoMode } from "@/lib/data/coaches";
import type { CoachProfile, Pack, Service, Slot } from "@/lib/data/types";
import { activePacks, type ActivePack } from "@/lib/data/bookings";
import { LOCATION_LABELS } from "@/lib/data/types";
import { formatEuros, packDetails } from "@/lib/pricing";
import { addDays, formatDayNumber, formatHour, formatLongDate, formatWeekday, parisDay } from "@/lib/time/paris";
import { PayForm } from "./pay-form";

export const metadata: Metadata = {
  title: "Réserver une séance",
  robots: { index: false },
};

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

export default function ReserverPage({ params, searchParams }: PageProps<"/reserver/[slug]">) {
  return (
    <div className="bg-linen">
      <div className="mx-auto w-full max-w-[1216px] px-5 py-8 sm:px-8">
        <Suspense fallback={<div className="h-[640px] animate-pulse rounded-[12px] bg-white" />}>
          <Tunnel params={params} searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}

type TunnelChange = {
  prestation?: string;
  pack?: string;
  creneau?: string;
  semaine?: number;
};

function tunnelHref(slug: string, change: TunnelChange) {
  const query = new URLSearchParams();
  if (change.pack) query.set("pack", change.pack);
  else if (change.prestation) query.set("prestation", change.prestation);
  if (change.creneau) query.set("creneau", change.creneau);
  if (change.semaine) query.set("semaine", String(change.semaine));
  const text = query.toString();
  return `/reserver/${slug}${text ? `?${text}` : ""}`;
}

async function Tunnel({ params, searchParams }: Pick<PageProps<"/reserver/[slug]">, "params" | "searchParams">) {
  const [{ slug }, search, user] = await Promise.all([params, searchParams, getCurrentUser()]);
  const coach = await getCoachProfile(slug);
  if (!coach) notFound();

  const pack = coach.packs.find((item) => item.id === first(search.pack));
  const service =
    coach.services.find((item) => item.id === (pack?.serviceId ?? first(search.prestation))) ?? coach.services[0];
  const slot = coach.slots.find((item) => item.id === first(search.creneau));
  const week = Math.min(Math.max(Number(first(search.semaine)) || 0, 0), 1);
  const cancelled = first(search.paiement) === "annule";

  const choice = { prestation: service?.id, pack: pack?.id };
  const suite = tunnelHref(coach.slug, { ...choice, creneau: slot?.id });
  const isAthlete = user && (user.profile.role === "athlete" || user.profile.role === "admin");
  // A pack already paid for this session: the athlete books without paying.
  const owned =
    isAthlete && !pack && !isDemoMode()
      ? (await activePacks(user.id, coach.id)).find((item) => item.serviceId === service?.id)
      : undefined;

  const disabledReason = isDemoMode()
    ? "Aperçu : le paiement sera activé à la mise en ligne."
    : !slot
      ? "Choisissez un créneau pour continuer."
      : !isAthlete
        ? "Identifiez-vous pour continuer."
        : undefined;

  return (
    <>
      <Link href={`/coachs/${coach.slug}`} className="inline-flex items-center gap-1 text-sm text-body hover:text-ink">
        <ChevronLeft className="size-4" strokeWidth={1.75} aria-hidden /> Retour au profil de {coach.name}
      </Link>
      <h1 className="mt-3 text-[32px] font-semibold">{pack ? "Réserver votre pack" : "Réserver votre séance"}</h1>
      {isDemoMode() ? <DemoNotice className="mt-4" /> : null}
      {cancelled ? (
        <p role="status" className="mt-4 rounded-[8px] border border-line-strong bg-white px-4 py-3 text-sm text-body">
          Le paiement n&apos;a pas été finalisé. Votre créneau a été libéré : choisissez-le à nouveau pour réserver.
        </p>
      ) : null}

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="grid gap-4">
          <Step
            number={1}
            title={pack ? "Pack et première séance" : "Prestation et créneau"}
            done={Boolean(service && slot)}
          >
            <ServicePicker coach={coach} selected={service} pack={pack} slotId={slot?.id} />
            <WeekPicker coach={coach} choice={choice} selected={slot} week={week} />
          </Step>

          <Step number={2} title="Identification" done={Boolean(isAthlete)}>
            {isAthlete ? (
              <p className="text-[15px] text-body">
                Connecté en tant que{" "}
                <strong className="text-ink">
                  {[user.profile.first_name, user.profile.last_name].filter(Boolean).join(" ") || user.email}
                </strong>
                {user.email ? ` (${user.email})` : ""}.
              </p>
            ) : user ? (
              <p className="text-[15px] text-body">
                Vous êtes connecté avec un compte coach. Connectez-vous avec un compte sportif pour réserver.
              </p>
            ) : (
              <div className="grid gap-8 md:grid-cols-2">
                <div>
                  <h3 className="text-[17px] font-semibold">Nouveau sur TrainIT ?</h3>
                  <p className="mt-1 mb-5 text-sm text-muted">Créez votre compte en une minute.</p>
                  <SignUpForm suite={suite} submitLabel="Créer mon compte et continuer" />
                </div>
                <div className="md:border-l md:border-line md:pl-8">
                  <h3 className="text-[17px] font-semibold">Déjà un compte ?</h3>
                  <p className="mt-1 mb-5 text-sm text-muted">Connectez-vous pour continuer.</p>
                  <SignInForm suite={suite} secondary />
                </div>
              </div>
            )}
          </Step>

          <Step number={3} title={owned ? "Votre pack" : "Paiement"} done={false}>
            {owned ? (
              <p className="mb-5 flex gap-2 text-[15px] text-body">
                <ShieldCheck className="mt-0.5 size-5 shrink-0 text-ink" strokeWidth={1.5} aria-hidden />
                Cette séance est comprise dans votre {owned.title.toLowerCase()} : il vous reste {owned.sessionsLeft}{" "}
                séance
                {owned.sessionsLeft > 1 ? "s" : ""}, à utiliser avant le {formatLongDate(owned.expiresAt)}. Vous
                n&apos;avez rien à payer.
              </p>
            ) : (
              <p className="mb-5 flex gap-2 text-[15px] text-body">
                <ShieldCheck className="mt-0.5 size-5 shrink-0 text-ink" strokeWidth={1.5} aria-hidden />
                {pack
                  ? "Votre paiement est conservé par TrainIT. Le coach est payé séance après séance, à chaque fois que vous lui donnez votre code."
                  : "Votre paiement est conservé par TrainIT jusqu'à la fin de la séance. Le coach n'est payé qu'une fois que vous lui avez donné votre code."}
              </p>
            )}
            <PayForm
              serviceId={service?.id}
              packId={pack?.id}
              packPurchaseId={owned?.purchaseId}
              slotId={slot?.id}
              label={payLabel(service, pack, owned)}
              disabledReason={disabledReason}
            />
          </Step>
        </div>

        <Summary coach={coach} service={service} pack={pack} owned={owned} slot={slot} />
      </div>
    </>
  );
}

function payLabel(service?: Service, pack?: Pack, owned?: ActivePack) {
  if (owned) return "Réserver avec mon pack";
  if (pack) return `Payer ${formatEuros(pack.priceCents)}`;
  return service ? `Payer ${formatEuros(service.priceCents)}` : "Payer";
}

function Step({
  number,
  title,
  done,
  children,
}: {
  number: number;
  title: string;
  done: boolean;
  children: ReactNode;
}) {
  return (
    <section className="rounded-[12px] border border-line bg-white p-6">
      <h2 className="flex items-center gap-3 text-xl font-semibold">
        <span
          className={cn(
            "grid size-8 place-items-center rounded-full text-sm font-semibold",
            done ? "bg-action-soft text-action-text" : "border border-line-strong text-ink",
          )}
        >
          {done ? "✓" : number}
        </span>
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function ServicePicker({
  coach,
  selected,
  pack,
  slotId,
}: {
  coach: CoachProfile;
  selected?: Service;
  pack?: Pack;
  slotId?: string;
}) {
  return (
    <div className="grid gap-2">
      {coach.services.map((service) => (
        <Choice
          key={service.id}
          href={tunnelHref(coach.slug, {
            prestation: service.id,
            creneau: slotId,
          })}
          active={!pack && service.id === selected?.id}
          title={service.title}
          details={`${service.durationMinutes} min · ${LOCATION_LABELS[service.locationType]}`}
          price={formatEuros(service.priceCents)}
        />
      ))}
      {coach.packs.length ? <p className="mt-3 text-xs font-bold tracking-[0.06em] text-muted">PACKS</p> : null}
      {coach.packs.map((item) => (
        <Choice
          key={item.id}
          href={tunnelHref(coach.slug, { pack: item.id, creneau: slotId })}
          active={item.id === pack?.id}
          title={item.title}
          details={packDetails(item)}
          price={formatEuros(item.priceCents)}
        />
      ))}
    </div>
  );
}

function Choice({
  href,
  active,
  title,
  details,
  price,
}: {
  href: string;
  active: boolean;
  title: string;
  details: string;
  price: string;
}) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={active ? "true" : undefined}
      className={cn(
        "flex items-center gap-4 rounded-[10px] border px-4 py-3 transition-colors",
        active ? "border-ink bg-linen" : "border-line hover:border-line-strong",
      )}
    >
      <span
        aria-hidden
        className={cn("size-4 shrink-0 rounded-full border", active ? "border-[5px] border-ink" : "border-line-strong")}
      />
      <span className="min-w-0 flex-1">
        <span className="block font-semibold">{title}</span>
        <span className="block text-sm text-muted">{details}</span>
      </span>
      <span className="font-semibold">{price}</span>
    </Link>
  );
}

function WeekPicker({
  coach,
  choice,
  selected,
  week,
}: {
  coach: CoachProfile;
  choice: TunnelChange;
  selected?: Slot;
  week: number;
}) {
  const today = parisDay(new Date());
  const start = addDays(today, week * 7);
  const days = Array.from({ length: 7 }, (_, index) => addDays(start, index));

  return (
    <div className="mt-6">
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-[15px] font-semibold">
          <CalendarDays className="size-4" strokeWidth={1.75} aria-hidden /> Choisissez votre créneau
        </h3>
        <div className="flex gap-1">
          <WeekLink
            href={week > 0 ? tunnelHref(coach.slug, { ...choice, creneau: selected?.id }) : undefined}
            label="Semaine précédente"
          >
            <ChevronLeft className="size-4" strokeWidth={1.75} />
          </WeekLink>
          <WeekLink
            href={
              week < 1
                ? tunnelHref(coach.slug, {
                    ...choice,
                    creneau: selected?.id,
                    semaine: 1,
                  })
                : undefined
            }
            label="Semaine suivante"
          >
            <ChevronRight className="size-4" strokeWidth={1.75} />
          </WeekLink>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-7 gap-2">
        {days.map((day) => {
          const slots = coach.slots.filter((slot) => parisDay(new Date(slot.startsAt)) === day);
          return (
            <div key={day} className="flex flex-col gap-2">
              <p className="pb-1 text-center text-xs leading-tight">
                <span className="block font-semibold text-ink first-letter:uppercase">{formatWeekday(day)}</span>
                <span className="text-muted">{formatDayNumber(day)}</span>
              </p>
              {slots.length ? (
                slots.map((slot) => (
                  <SlotPill
                    key={slot.id}
                    href={tunnelHref(coach.slug, {
                      ...choice,
                      creneau: slot.id,
                      semaine: week,
                    })}
                    label={formatHour(slot.startsAt)}
                    selected={slot.id === selected?.id}
                    ariaLabel={`${formatWeekday(day)} ${formatDayNumber(day)} à ${formatHour(slot.startsAt)}`}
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
    </div>
  );
}

function WeekLink({ href, label, children }: { href?: string; label: string; children: ReactNode }) {
  const className = "grid size-9 place-items-center rounded-[8px] border border-line-strong";
  if (!href) {
    return (
      <span aria-hidden className={cn(className, "opacity-40")}>
        {children}
      </span>
    );
  }
  return (
    <Link href={href} scroll={false} aria-label={label} className={cn(className, "hover:border-ink")}>
      {children}
    </Link>
  );
}

function Summary({
  coach,
  service,
  pack,
  owned,
  slot,
}: {
  coach: CoachProfile;
  service?: Service;
  pack?: Pack;
  owned?: ActivePack;
  slot?: Slot;
}) {
  const total = owned ? 0 : (pack?.priceCents ?? service?.priceCents);
  return (
    <aside className="rounded-[12px] border border-line bg-white p-6 lg:sticky lg:top-24">
      <div className="flex items-center gap-4">
        {coach.photoUrl ? (
          <Photo src={coach.photoUrl} alt="" position={coach.photoPosition} className="size-16 shrink-0" sizes="64px" />
        ) : null}
        <div>
          <p className="font-semibold">{coach.name}</p>
          <p className="text-sm text-muted">{placeLabel(coach)}</p>
        </div>
      </div>
      <dl className="mt-6 grid gap-4 border-t border-line pt-6 text-[15px]">
        <Row label="Prestation">{service ? service.title : "—"}</Row>
        {pack ? (
          <Row label="Pack">
            {pack.sessionCount} séances, valable {pack.validityMonths} mois
          </Row>
        ) : null}
        {owned ? (
          <Row label="Pack">
            {owned.sessionsLeft} séance{owned.sessionsLeft > 1 ? "s" : ""} restante{owned.sessionsLeft > 1 ? "s" : ""}
          </Row>
        ) : null}
        <Row label={pack ? "Première séance" : "Date"}>
          {slot ? (
            <span className="first-letter:uppercase">
              {formatLongDate(slot.startsAt)} à {formatHour(slot.startsAt)}
            </span>
          ) : (
            <span className="text-muted">À choisir</span>
          )}
        </Row>
        {service ? (
          <>
            <Row label="Durée">
              <span className="inline-flex items-center gap-1">
                <Clock className="size-3.5" strokeWidth={1.75} aria-hidden /> {service.durationMinutes} min
              </span>
            </Row>
            <Row label="Lieu">
              <span className="inline-flex items-center gap-1">
                <MapPin className="size-3.5" strokeWidth={1.75} aria-hidden /> {LOCATION_LABELS[service.locationType]}
              </span>
            </Row>
          </>
        ) : null}
      </dl>
      <div className="mt-6 flex items-baseline justify-between border-t border-line pt-6">
        <span className="font-semibold">Total</span>
        <span className="text-2xl font-semibold">{total !== undefined ? formatEuros(total) : "—"}</span>
      </div>
      <p className="mt-1 text-right text-xs text-muted">
        {pack ? `Soit ${formatEuros(Math.round(pack.priceCents / pack.sessionCount))} la séance · ` : ""}
        Aucun frais de service
      </p>
      <p className="mt-6 rounded-[8px] bg-linen px-4 py-3 text-sm leading-relaxed text-body">
        {pack || owned
          ? `Chaque séance du pack s'annule gratuitement jusqu'à ${coach.cancellationHours} h avant, depuis votre espace. Elle est alors de nouveau disponible sur votre pack.`
          : `Annulation gratuite jusqu'à ${coach.cancellationHours} h avant la séance, depuis votre espace. Vous êtes alors remboursé intégralement.`}
      </p>
    </aside>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right font-medium">{children}</dd>
    </div>
  );
}
