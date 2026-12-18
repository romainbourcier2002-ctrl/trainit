import { ArrowRight, BadgeCheck, CalendarCheck, KeyRound, Search, ShieldCheck, Undo2 } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { CoachTile } from "@/components/coach-card";
import { DemoNotice } from "@/components/demo-notice";
import { SearchForm } from "@/components/search-form";
import { ButtonLink } from "@/components/ui/button";
import { Container, SectionTitle } from "@/components/ui/container";
import { Photo } from "@/components/ui/photo";
import { AREAS, FEATURED_SPORTS, SPORTS } from "@/lib/content/sports";
import { featuredCoaches, isDemoMode } from "@/lib/data/coaches";
import { parisDay } from "@/lib/time/paris";

const STEPS = [
  {
    icon: Search,
    title: "Recherchez",
    text: "Trouvez votre coach idéal selon vos objectifs, votre quartier et votre budget.",
  },
  {
    icon: CalendarCheck,
    title: "Réservez",
    text: "Choisissez votre créneau et payez en ligne en toute sécurité. La confirmation est immédiate.",
  },
  {
    icon: KeyRound,
    title: "Validez votre séance",
    text: "À la fin de la séance, vous donnez votre code à 6 chiffres au coach. C'est lui qui déclenche son paiement.",
  },
];

const COMMITMENTS = [
  {
    icon: BadgeCheck,
    title: "Coachs diplômés et vérifiés",
    text: "Tous les coachs présents sur TrainIT sont diplômés d'État ou certifiés RNCP. Chaque profil est vérifié avant sa publication.",
  },
  {
    icon: ShieldCheck,
    title: "Paiement sécurisé via Stripe",
    text: "Votre paiement est conservé jusqu'à la fin de la séance. Sans votre code, le coach n'est pas payé.",
  },
  {
    icon: Undo2,
    title: "Remboursement garanti",
    text: "Si vous annulez dans le délai indiqué par le coach, ou si la séance n'a pas lieu, vous êtes remboursé.",
  },
];

const FAQ = [
  {
    q: "Comment fonctionne TrainIT ?",
    a: "TrainIT met en relation les sportifs avec des coachs diplômés à Bordeaux. Recherchez par sport ou par quartier, consultez les profils et les créneaux, réservez et payez en ligne. Vous recevez une confirmation immédiate par e-mail.",
  },
  {
    q: "Puis-je choisir mon coach ?",
    a: "Oui, vous êtes entièrement libre. Comparez les profils, les diplômes, les avis et les tarifs, puis réservez avec le coach qui vous correspond.",
  },
  {
    q: "Les coachs sont-ils vérifiés ?",
    a: "Tous les coachs présents sur TrainIT sont diplômés d'État ou certifiés RNCP. Nous contrôlons leurs diplômes et leur carte professionnelle avant de publier leur profil.",
  },
  {
    q: "Puis-je annuler une séance ?",
    a: "Oui, depuis votre espace, jusqu'au délai indiqué par le coach (24 heures avant la séance en général). Vous êtes alors remboursé intégralement.",
  },
  {
    q: "Combien coûte TrainIT pour un sportif ?",
    a: "Rien. Il n'y a ni abonnement ni frais de service. Vous payez uniquement le prix de la séance fixé par le coach.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero: one question, as on Planity */}
      <section className="border-b border-line bg-linen">
        <Container className="grid items-center gap-12 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:py-16">
          <div>
            <h1 className="text-[44px] leading-[1.05] font-semibold sm:text-[56px]">
              Plus jamais seuls pour atteindre vos objectifs sportifs
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-body">
              Réservez votre coach sportif en toute simplicité et atteignez vos objectifs avec un accompagnement
              personnalisé. Fiable, sécurisé, efficace.
            </p>
            <SearchForm className="mt-9 max-w-[680px]" />
            <p className="mt-5 text-sm text-body">
              Réservation en ligne 24/7 <span className="px-1.5 text-line-strong">•</span> Coachs diplômés et
              vérifiés <span className="px-1.5 text-line-strong">•</span> Paiement sécurisé
            </p>
          </div>
          <Photo
            src="/photos/coach-salle-sourire.jpg"
            alt="Une coach sportive sourit pendant une séance en salle"
            priority
            position="center 30%"
            className="hidden aspect-[4/5] max-h-[560px] lg:block"
            sizes="(min-width: 1024px) 480px, 0px"
          />
        </Container>
      </section>

      {/* Sports */}
      <section>
        <Container className="py-16">
          <SectionTitle>Quel sport voulez-vous pratiquer ?</SectionTitle>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_SPORTS.map((sport) => (
              <Link key={sport.slug} href={`/coachs?sport=${sport.slug}`} className="group">
                <Photo
                  src={sport.photo}
                  alt={sport.alt}
                  position={sport.position}
                  className="aspect-[4/3]"
                  sizes="(min-width: 1024px) 290px, 50vw"
                />
                <p className="mt-3 flex items-center justify-between text-[17px] font-semibold">
                  {sport.label}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={1.75} aria-hidden />
                </p>
              </Link>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-2">
            {SPORTS.filter((sport) => !FEATURED_SPORTS.some((featured) => featured.slug === sport.slug)).map((sport) => (
              <Link
                key={sport.slug}
                href={`/coachs?sport=${sport.slug}`}
                className="rounded-[8px] border border-line-strong px-4 py-2 text-sm text-ink transition-colors hover:border-ink"
              >
                {sport.label}
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Coaches near you, with their slots */}
      <section className="border-y border-line bg-linen">
        <Container className="py-16">
          <div className="flex items-end justify-between gap-6">
            <div>
              <SectionTitle>Coachs disponibles près de chez vous</SectionTitle>
              <p className="mt-2 text-body">Cliquez sur un créneau pour réserver directement.</p>
            </div>
            <Link href="/coachs" className="hidden text-[15px] font-medium text-ink underline underline-offset-4 sm:inline">
              Voir tous les coachs
            </Link>
          </div>
          <Suspense fallback={<TilesSkeleton />}>
            <FeaturedCoaches />
          </Suspense>
        </Container>
      </section>

      {/* How it works */}
      <section id="fonctionnement">
        <Container className="py-16">
          <SectionTitle>Comment fonctionne TrainIT</SectionTitle>
          <ol className="mt-10 grid gap-10 md:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, text }, index) => (
              <li key={title}>
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-full border border-line-strong text-[15px] font-semibold">
                    {index + 1}
                  </span>
                  <Icon className="size-5 text-ink" strokeWidth={1.5} aria-hidden />
                </div>
                <h3 className="mt-5 text-xl font-semibold">{title}</h3>
                <p className="mt-2 leading-relaxed text-body">{text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Commitments */}
      <section className="border-t border-line">
        <Container className="py-16">
          <SectionTitle>Nos engagements</SectionTitle>
          <p className="mt-3 max-w-2xl text-body">
            Nous plaçons la sécurité, la fiabilité et la transparence au cœur de notre plateforme.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {COMMITMENTS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-[12px] border border-line p-6">
                <Icon className="size-6 text-ink" strokeWidth={1.5} aria-hidden />
                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                <p className="mt-2 leading-relaxed text-body">{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* For coaches: one link, the offer lives on its own page */}
      <section>
        <Container className="pb-16">
          <div className="grid items-center gap-10 overflow-hidden rounded-[16px] bg-ink text-white lg:grid-cols-[1fr_0.8fr]">
            <div className="p-10 lg:p-14">
              <p className="text-sm font-semibold text-white/70">Vous êtes coach ?</p>
              <h2 className="mt-3 text-[32px] leading-tight font-semibold">
                Rejoignez TrainIT et développez votre clientèle dès aujourd&apos;hui
              </h2>
              <p className="mt-4 max-w-lg leading-relaxed text-white/75">
                Votre profil vérifié, vos réservations, vos paiements et votre suivi client au même endroit.
                Aucune commission sur vos séances.
              </p>
              <ButtonLink href="/devenir-coach" size="lg" className="mt-8">
                Découvrir l&apos;offre coach
              </ButtonLink>
            </div>
            <Photo
              src="/photos/cours-collectif.jpg"
              alt="Un coach anime une séance collective"
              className="hidden h-full min-h-[360px] rounded-none lg:block"
              sizes="(min-width: 1024px) 520px, 0px"
            />
          </div>
        </Container>
      </section>

      {/* FAQ + local SEO */}
      <section className="border-t border-line bg-linen">
        <Container className="grid gap-12 py-16 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionTitle>Questions fréquentes</SectionTitle>
            <h2 className="mt-12 text-lg font-semibold">Coachs sportifs par quartier</h2>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[15px] text-body">
              {AREAS.map((area) => (
                <li key={area}>
                  <Link href={`/coachs?lieu=${encodeURIComponent(area)}`} className="hover:text-ink hover:underline">
                    Coach sportif {area}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="divide-y divide-line-strong border-y border-line-strong">
            {FAQ.map(({ q, a }) => (
              <details key={q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[17px] font-semibold [&::-webkit-details-marker]:hidden">
                  {q}
                  <span aria-hidden className="text-2xl font-normal text-muted transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-body">{a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

async function FeaturedCoaches() {
  const coaches = await featuredCoaches(4);
  const today = parisDay(new Date());
  if (!coaches.length) {
    return (
      <p className="mt-8 rounded-[12px] border border-line bg-white px-6 py-10 text-center text-body">
        Les premiers coachs arrivent bientôt à Bordeaux.
      </p>
    );
  }
  return (
    <>
      {isDemoMode() ? <DemoNotice className="mt-6" /> : null}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {coaches.map((coach) => (
          <CoachTile key={coach.id} coach={coach} today={today} />
        ))}
      </div>
    </>
  );
}

function TilesSkeleton() {
  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-busy>
      {Array.from({ length: 4 }, (_, index) => (
        <div key={index} className="h-[420px] animate-pulse rounded-[12px] bg-white" />
      ))}
    </div>
  );
}
