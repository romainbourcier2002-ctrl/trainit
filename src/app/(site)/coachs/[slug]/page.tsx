import { BadgeCheck, Clock, MapPin, ShieldCheck } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CoachAvatar } from "@/components/coach-card";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { sportLabel } from "@/lib/content/sports";
import { getCoachBySlug } from "@/lib/data/coaches";
import { formatEuros } from "@/lib/pricing";

const LOCATION_LABELS = {
  domicile: "À domicile",
  exterieur: "En extérieur",
  salle: "En salle",
  visio: "En visio",
} as const;

export default function CoachProfilePage({ params }: PageProps<"/coachs/[slug]">) {
  return (
    <Container className="py-12">
      <Suspense fallback={<div className="h-80 animate-pulse rounded-5xl bg-card" />}>
        <CoachProfile params={params} />
      </Suspense>
    </Container>
  );
}

async function CoachProfile({ params }: Pick<PageProps<"/coachs/[slug]">, "params">) {
  const { slug } = await params;
  const result = await getCoachBySlug(slug);
  if (!result) notFound();
  const { coach, services } = result;

  const name = coach.first_name ?? coach.headline ?? "Coach TrainIT";

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
      <div className="space-y-6">
        <section className="grain rounded-5xl bg-ink p-8 text-white sm:p-10">
          <div className="flex flex-wrap items-center gap-6">
            <CoachAvatar name={coach.first_name ?? coach.slug} size="lg" />
            <div>
              <h1 className="flex items-center gap-2 font-display text-4xl font-extrabold sm:text-5xl">
                {name}
                <BadgeCheck className="size-8 fill-lime text-ink" aria-label="Diplômes vérifiés" />
              </h1>
              <p className="mt-2 flex items-center gap-1.5 text-white/70">
                <MapPin className="size-4" aria-hidden />
                {coach.city}
              </p>
            </div>
          </div>
          <ul className="mt-8 flex flex-wrap gap-2">
            {coach.sports.map((sport) => (
              <li key={sport} className="rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium">
                {sportLabel(sport)}
              </li>
            ))}
          </ul>
        </section>
        {coach.bio ? (
          <section className="rounded-5xl bg-card p-8 ring-1 ring-line sm:p-10">
            <h2 className="font-display text-2xl font-bold">À propos</h2>
            <p className="mt-4 leading-relaxed whitespace-pre-line text-muted">{coach.bio}</p>
          </section>
        ) : null}
      </div>

      <aside className="space-y-4 rounded-5xl bg-card p-6 ring-1 ring-line lg:sticky lg:top-24 lg:self-start">
        <h2 className="font-display text-2xl font-bold">Réserver une séance</h2>
        {services.length ? (
          <ul className="space-y-3">
            {services.map((service) => (
              <li key={service.id} className="rounded-3xl bg-paper p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-semibold">{service.title}</div>
                    <div className="mt-1 flex items-center gap-1 text-sm text-muted">
                      <Clock className="size-3.5" aria-hidden />
                      {service.duration_minutes} min · {LOCATION_LABELS[service.location_type]}
                    </div>
                  </div>
                  <div className="font-display text-xl font-extrabold">{formatEuros(service.price_cents)}</div>
                </div>
                <ButtonLink href={`/reserver/${coach.slug}?seance=${service.id}`} className="mt-4 w-full">
                  Choisir un créneau
                </ButtonLink>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted">Ce coach n&apos;a pas encore publié de séance.</p>
        )}
        <p className="flex gap-2 rounded-3xl bg-lime-soft p-4 text-sm">
          <ShieldCheck className="size-5 shrink-0" aria-hidden />
          Ton paiement est bloqué jusqu&apos;à la fin de la séance. Le coach est payé quand tu lui donnes ton code.
        </p>
      </aside>
    </div>
  );
}
