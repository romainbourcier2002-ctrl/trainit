import { BadgeCheck, Clock, MapPin } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense } from "react";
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
      <Suspense fallback={<div className="h-64 animate-pulse rounded-3xl bg-surface" />}>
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

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
      <div>
        <div className="flex items-center gap-5">
          <div className="grid size-20 place-items-center rounded-3xl bg-brand-100 text-2xl font-bold text-brand-700">
            {(coach.first_name ?? coach.slug).charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="flex items-center gap-2 text-3xl font-bold tracking-tight">
              {coach.first_name ?? coach.headline ?? "Coach TrainIT"}
              <BadgeCheck className="size-6 text-brand-600" aria-label="Diplômes vérifiés" />
            </h1>
            <p className="mt-1 flex items-center gap-1 text-muted">
              <MapPin className="size-4" aria-hidden />
              {coach.city}
            </p>
          </div>
        </div>
        <ul className="mt-6 flex flex-wrap gap-2">
          {coach.sports.map((sport) => (
            <li key={sport} className="rounded-full bg-surface px-3 py-1 text-sm font-medium">
              {sportLabel(sport)}
            </li>
          ))}
        </ul>
        {coach.bio ? (
          <section className="mt-10">
            <h2 className="text-xl font-semibold">À propos</h2>
            <p className="mt-3 whitespace-pre-line leading-7 text-muted">{coach.bio}</p>
          </section>
        ) : null}
      </div>

      <aside className="space-y-4 rounded-3xl border border-line p-6 lg:sticky lg:top-24 lg:self-start">
        <h2 className="text-lg font-semibold">Séances proposées</h2>
        {services.length ? (
          <ul className="space-y-3">
            {services.map((service) => (
              <li key={service.id} className="rounded-2xl bg-surface p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-semibold">{service.title}</div>
                    <div className="mt-1 flex items-center gap-1 text-sm text-muted">
                      <Clock className="size-3.5" aria-hidden />
                      {service.duration_minutes} min · {LOCATION_LABELS[service.location_type]}
                    </div>
                  </div>
                  <div className="font-bold">{formatEuros(service.price_cents)}</div>
                </div>
                <ButtonLink
                  href={`/reserver/${coach.slug}?seance=${service.id}`}
                  className="mt-3 w-full"
                >
                  Réserver
                </ButtonLink>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted">Ce coach n&apos;a pas encore publié de séance.</p>
        )}
        <p className="text-xs text-muted">
          Paiement sécurisé. Le coach est payé après la séance, quand vous lui donnez votre code.
        </p>
      </aside>
    </div>
  );
}
