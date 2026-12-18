import { Clock, MapPin, ShieldCheck } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { VerifiedBadge } from "@/components/coach-card";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Photo } from "@/components/ui/photo";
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
    <Container className="py-10 sm:py-14">
      <Suspense fallback={<div className="h-96 animate-pulse rounded-[12px] bg-linen" />}>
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
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_400px]">
      <div>
        <div className="grid grid-cols-3 gap-3">
          <Photo className="col-span-2 row-span-2 aspect-square" alt={`Photo de ${name}`} priority />
          <Photo className="aspect-square" alt={`${name} en séance`} />
          <Photo className="aspect-square" alt={`Lieu de séance de ${name}`} />
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <h1 className="text-[36px] font-semibold">{name}</h1>
          <VerifiedBadge />
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-body">
          <MapPin className="size-4" strokeWidth={1.5} aria-hidden />
          {coach.city}
        </p>
        <p className="mt-2 text-body">{coach.sports.map(sportLabel).join(" · ")}</p>
        {coach.bio ? (
          <section className="mt-10 border-t border-line pt-8">
            <h2 className="text-xl font-semibold">À propos</h2>
            <p className="mt-4 leading-relaxed whitespace-pre-line text-body">{coach.bio}</p>
          </section>
        ) : null}
      </div>

      <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-[12px] border border-line p-6">
          <h2 className="text-xl font-semibold">Réserver une séance</h2>
          {services.length ? (
            <ul className="mt-5 divide-y divide-line border-y border-line">
              {services.map((service) => (
                <li key={service.id} className="flex items-center justify-between gap-4 py-4">
                  <div>
                    <div className="font-semibold">{service.title}</div>
                    <div className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                      <Clock className="size-3.5" strokeWidth={1.5} aria-hidden />
                      {service.duration_minutes} min · {LOCATION_LABELS[service.location_type]}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">{formatEuros(service.price_cents)}</div>
                    <ButtonLink href={`/reserver/${coach.slug}?seance=${service.id}`} size="sm" className="mt-2">
                      Choisir
                    </ButtonLink>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-[15px] text-muted">Ce coach n&apos;a pas encore publié de séance.</p>
          )}
        </div>
        <p className="flex gap-3 rounded-[12px] bg-linen p-5 text-sm leading-relaxed text-body">
          <ShieldCheck className="size-5 shrink-0 text-club" strokeWidth={1.5} aria-hidden />
          Votre paiement est conservé jusqu&apos;à la fin de la séance. Le coach est payé lorsque vous lui
          donnez votre code.
        </p>
      </aside>
    </div>
  );
}
