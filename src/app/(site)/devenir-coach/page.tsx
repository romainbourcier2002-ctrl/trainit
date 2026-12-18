import { BadgeCheck, CalendarDays, CreditCard, TrendingUp } from "lucide-react";
import type { Metadata } from "next";
import { PricingTable } from "@/components/pricing-table";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Devenir coach sur TrainIT",
  description:
    "Coachs sportifs diplômés de Bordeaux : recevez des réservations en ligne et soyez payé après chaque séance.",
};

const BENEFITS = [
  {
    icon: TrendingUp,
    title: "Plus de visibilité",
    text: "Apparaissez dans les recherches des sportifs de Bordeaux, par sport et par quartier.",
  },
  {
    icon: CalendarDays,
    title: "Un agenda en ligne",
    text: "Publiez vos créneaux. Vos clients réservent et paient sans échange de messages.",
  },
  {
    icon: CreditCard,
    title: "Paiement garanti",
    text: "Le client paie à la réservation. Vous recevez l'argent dès que vous saisissez son code en fin de séance.",
  },
  {
    icon: BadgeCheck,
    title: "Le badge vérifié",
    text: "Vos diplômes contrôlés rassurent vos futurs clients et vous distinguent.",
  },
];

const ONBOARDING = [
  "Créez votre compte coach",
  "Envoyez vos diplômes et votre carte professionnelle",
  "Reliez votre compte bancaire avec Stripe",
  "Choisissez votre abonnement et publiez votre profil",
];

export default function DevenirCoachPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-brand-50 to-white">
        <Container className="py-20 text-center">
          <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            Développez votre activité de coach à Bordeaux
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">
            TrainIT s&apos;occupe des réservations et des paiements. Vous vous concentrez sur vos
            séances.
          </p>
          <ButtonLink href="/inscription?role=coach" size="lg" className="mt-10">
            Créer mon profil coach
          </ButtonLink>
        </Container>
      </section>

      <section className="py-16">
        <Container className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-line p-6">
              <Icon className="size-6 text-brand-600" aria-hidden />
              <h2 className="mt-4 font-semibold">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
            </div>
          ))}
        </Container>
      </section>

      <section className="bg-surface py-16">
        <Container className="max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight">Votre inscription en 4 étapes</h2>
          <ol className="mt-6 space-y-3">
            {ONBOARDING.map((step, index) => (
              <li key={step} className="flex items-center gap-4 rounded-2xl bg-white p-4">
                <span className="grid size-8 place-items-center rounded-full bg-brand-600 text-sm font-bold text-white">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <h2 className="mb-10 text-center text-2xl font-bold tracking-tight">Choisissez votre formule</h2>
          <PricingTable />
        </Container>
      </section>
    </>
  );
}
