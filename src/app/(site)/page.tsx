import { ArrowRight, BadgeCheck, CalendarCheck, KeyRound, Search, ShieldCheck, Wallet } from "lucide-react";
import Link from "next/link";
import { SearchForm } from "@/components/search-form";
import { ButtonLink } from "@/components/ui/button";
import { Container, Eyebrow, SectionTitle } from "@/components/ui/container";
import { Photo } from "@/components/ui/photo";
import { AREAS, FEATURED_SPORTS, SPORTS } from "@/lib/content/sports";

const STEPS = [
  {
    icon: Search,
    title: "Choisissez votre coach",
    text: "Comparez les profils, les diplômes, les tarifs et les quartiers où chaque coach intervient.",
  },
  {
    icon: CalendarCheck,
    title: "Réservez un créneau",
    text: "Les disponibilités sont à jour. Vous réservez et réglez votre séance en quelques instants.",
  },
  {
    icon: KeyRound,
    title: "Validez avec votre code",
    text: "En fin de séance, vous donnez votre code à 6 chiffres au coach. C'est ce qui déclenche son paiement.",
  },
];

const TRUST = [
  {
    icon: BadgeCheck,
    title: "Diplômes vérifiés",
    text: "Chaque coach nous transmet ses diplômes d'État et sa carte professionnelle. Nous les contrôlons avant de publier son profil.",
  },
  {
    icon: ShieldCheck,
    title: "Paiement protégé",
    text: "Votre paiement est conservé jusqu'à la fin de la séance. Sans votre code, le coach n'est pas payé.",
  },
  {
    icon: Wallet,
    title: "Aucun frais pour vous",
    text: "La réservation est gratuite. Vous payez uniquement le prix de la séance fixé par le coach.",
  },
];

const FAQ = [
  {
    q: "Comment vérifiez-vous les diplômes des coachs ?",
    a: "Chaque coach nous transmet ses diplômes (BPJEPS, licence STAPS, DEJEPS…) et sa carte professionnelle d'éducateur sportif. Nous les contrôlons avant de publier son profil.",
  },
  {
    q: "Que se passe-t-il si la séance n'a pas lieu ?",
    a: "Tant que vous n'avez pas donné votre code, le coach n'est pas payé. En cas d'annulation, vous êtes remboursé selon les conditions indiquées lors de la réservation.",
  },
  {
    q: "Combien coûte TrainIT pour un sportif ?",
    a: "Rien. Il n'y a ni abonnement ni frais de service. Vous payez uniquement le prix de la séance.",
  },
  {
    q: "Où ont lieu les séances ?",
    a: "Selon le coach : à votre domicile, en extérieur, en salle ou en visio. Le lieu est indiqué sur chaque séance.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-line">
        <Container className="grid items-center gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div>
            <Eyebrow>Bordeaux et sa métropole</Eyebrow>
            <h1 className="mt-4 text-[40px] leading-[1.06] font-semibold sm:text-[56px]">
              Réservez un coach sportif diplômé, près de chez vous.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-body">
              Des coachs aux diplômes vérifiés, des créneaux disponibles en temps réel et un paiement versé
              au coach seulement après votre séance.
            </p>
            <SearchForm className="mt-10 max-w-[640px]" />
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-body">
              <li className="flex items-center gap-2">
                <BadgeCheck className="size-4 text-club" strokeWidth={1.5} aria-hidden /> Diplômes vérifiés
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-club" strokeWidth={1.5} aria-hidden /> Paiement protégé
              </li>
              <li className="flex items-center gap-2">
                <Wallet className="size-4 text-club" strokeWidth={1.5} aria-hidden /> Gratuit pour les sportifs
              </li>
            </ul>
          </div>
          <Photo
            src="/photos/squat-salle.jpg"
            className="aspect-[4/5] w-full lg:aspect-[5/6]"
            alt="Une sportive en squat avec une barre, en salle"
            position="center 40%"
            priority
          />
        </Container>
      </section>

      {/* Sports */}
      <section className="py-16 sm:py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle>Que souhaitez-vous pratiquer ?</SectionTitle>
            <Link href="/coachs" className="text-[15px] font-semibold underline underline-offset-4 hover:text-club">
              Tous les coachs
            </Link>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {FEATURED_SPORTS.map((sport) => (
              <li key={sport.slug}>
                <Link href={`/coachs?sport=${sport.slug}`} className="group block">
                  <Photo
                    src={sport.photo}
                    alt={sport.alt}
                    position={sport.position}
                    className="aspect-[4/5]"
                    sizes="(min-width: 1024px) 300px, 50vw"
                  />
                  <span className="mt-3 flex items-center justify-between text-[17px] font-semibold">
                    {sport.label}
                    <ArrowRight
                      className="size-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-ink"
                      strokeWidth={1.5}
                      aria-hidden
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <span className="mr-2 text-[15px] text-muted">Et aussi</span>
            {SPORTS.filter((sport) => !FEATURED_SPORTS.some((f) => f.slug === sport.slug)).map((sport) => (
              <Link
                key={sport.slug}
                href={`/coachs?sport=${sport.slug}`}
                className="rounded-[8px] border border-line-strong px-4 py-2 text-sm transition-colors hover:border-ink"
              >
                {sport.label}
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* How it works */}
      <section id="fonctionnement" className="scroll-mt-20 border-y border-line bg-linen py-16 sm:py-24">
        <Container>
          <Eyebrow>Comment ça marche</Eyebrow>
          <SectionTitle className="mt-3">Votre séance en trois étapes</SectionTitle>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, text }, index) => (
              <li key={title} className="border-t border-line-strong pt-6">
                <div className="flex items-center gap-3 text-sm font-semibold text-muted">
                  <span className="text-ink">0{index + 1}</span>
                  <Icon className="size-5 text-club" strokeWidth={1.5} aria-hidden />
                </div>
                <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                <p className="mt-2 leading-relaxed text-body">{text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Trust */}
      <section className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Photo
            src="/photos/coach-salle-sourire.jpg"
            className="aspect-[4/3] w-full"
            alt="Une coach sportive souriante dans sa salle"
            position="center 62%"
          />
          <div>
            <Eyebrow>La confiance avant tout</Eyebrow>
            <SectionTitle className="mt-3">Des professionnels, pas des inconnus.</SectionTitle>
            <div className="mt-10 space-y-8">
              {TRUST.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex gap-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-[8px] bg-club-soft text-club">
                    <Icon className="size-5" strokeWidth={1.5} aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{title}</h3>
                    <p className="mt-1 leading-relaxed text-body">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Areas */}
      <section className="border-t border-line py-16">
        <Container>
          <SectionTitle className="text-2xl sm:text-[26px]">Trouvez un coach dans votre quartier</SectionTitle>
          <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 text-[15px] sm:grid-cols-3 lg:grid-cols-6">
            {AREAS.map((area) => (
              <li key={area}>
                <Link href={`/coachs?lieu=${encodeURIComponent(area)}`} className="text-body hover:text-ink hover:underline">
                  {area}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Coaches band */}
      <section className="bg-ink text-white">
        <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-[13px] font-semibold tracking-[0.12em] text-white/50 uppercase">Vous êtes coach ?</p>
            <h2 className="mt-3 text-[32px] leading-tight font-semibold sm:text-[40px]">
              Développez votre clientèle à Bordeaux.
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/70">
              Agenda en ligne, paiements garantis et profil vérifié. Un abonnement à partir de 39 € par mois,
              sans commission sur vos séances.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <ButtonLink href="/devenir-coach" variant="light" size="lg">
              Découvrir l&apos;offre coach
            </ButtonLink>
            <ButtonLink href="/tarifs" size="lg" className="border border-white/30 bg-transparent hover:bg-white/10">
              Voir les tarifs
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionTitle>Questions fréquentes</SectionTitle>
          <div className="divide-y divide-line border-y border-line">
            {FAQ.map((item) => (
              <details key={item.q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[17px] font-semibold [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span aria-hidden className="text-xl font-normal text-muted transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="-mt-2 pb-6 leading-relaxed text-body">{item.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
