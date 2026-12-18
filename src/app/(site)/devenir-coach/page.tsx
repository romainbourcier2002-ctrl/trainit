import { BadgeCheck, CalendarDays, CreditCard, TrendingUp } from "lucide-react";
import type { Metadata } from "next";
import { PricingTable } from "@/components/pricing-table";
import { ButtonLink } from "@/components/ui/button";
import { Container, Eyebrow, SectionTitle } from "@/components/ui/container";
import { Photo } from "@/components/ui/photo";

export const metadata: Metadata = {
  title: "Devenir coach sur TrainIT",
  description:
    "Coachs sportifs diplômés de Bordeaux : recevez des réservations en ligne, soyez payé après chaque séance et conservez 100 % de vos revenus.",
};

const BENEFITS = [
  {
    icon: TrendingUp,
    title: "Visibilité optimisée",
    text: "Votre profil est mis en avant auprès des sportifs de Bordeaux qui cherchent un coach dans votre sport et votre quartier.",
  },
  {
    icon: CreditCard,
    title: "Revenus simplifiés",
    text: "Le sportif paie à la réservation. Vous êtes payé dès que vous saisissez son code en fin de séance. Aucune commission.",
  },
  {
    icon: BadgeCheck,
    title: "Pilotage intelligent",
    text: "Suivez vos revenus, vos réservations et vos séances à valider depuis un tableau de bord clair.",
  },
  {
    icon: CalendarDays,
    title: "Gestion facilitée",
    text: "Ouvrez et modifiez vos créneaux en temps réel. Les réservations sont possibles 24h/24, même quand vous êtes en séance.",
  },
];

const ONBOARDING = [
  "Créez votre compte coach en une minute",
  "Complétez votre profil et vos prestations",
  "Ouvrez vos créneaux",
  "Envoyez vos diplômes, nous les vérifions",
  "Activez vos paiements avec Stripe",
  "Choisissez votre formule : votre page est en ligne",
];

export default function DevenirCoachPage() {
  return (
    <>
      <section className="border-b border-line">
        <Container className="grid items-center gap-12 py-14 lg:grid-cols-2 lg:py-20">
          <div>
            <Eyebrow>Pour les coachs</Eyebrow>
            <h1 className="mt-4 text-[40px] leading-[1.06] font-semibold sm:text-[52px]">
              Coach sportif ? Rejoignez TrainIT et développez votre clientèle
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-body">
              Réservations, paiements et visibilité locale, réunis dans un seul outil pensé pour les coachs
              diplômés.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/devenir-coach/inscription" size="lg">
                Créer mon profil coach
              </ButtonLink>
              <ButtonLink href="#formules" variant="outline" size="lg">
                Voir les formules
              </ButtonLink>
            </div>
          </div>
          <Photo
            src="/photos/cours-collectif.jpg"
            className="aspect-[4/3] w-full"
            alt="Cours collectif de renforcement avec barres"
            priority
          />
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="border-t border-line-strong pt-6">
              <Icon className="size-6 text-ink" strokeWidth={1.5} aria-hidden />
              <h2 className="mt-4 text-lg font-semibold">{title}</h2>
              <p className="mt-2 leading-relaxed text-body">{text}</p>
            </div>
          ))}
        </Container>
      </section>

      <section className="border-y border-line bg-linen py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div>
            <Eyebrow>Inscription</Eyebrow>
            <SectionTitle className="mt-3">En ligne en quelques minutes</SectionTitle>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-body">
              Nous vérifions vos diplômes, puis votre profil apparaît dans les résultats de recherche.
            </p>
          </div>
          <ol className="divide-y divide-line-strong border-y border-line-strong">
            {ONBOARDING.map((step, index) => (
              <li key={step} className="flex items-center gap-5 py-5 text-[17px]">
                <span className="w-6 text-sm font-semibold text-muted">{index + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="formules" className="scroll-mt-20 py-16 sm:py-24">
        <Container>
          <SectionTitle className="mb-10">Choisissez votre formule</SectionTitle>
          <PricingTable />
        </Container>
      </section>
    </>
  );
}
