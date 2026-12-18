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
  { icon: TrendingUp, title: "De nouveaux clients", text: "Les sportifs de Bordeaux vous trouvent par sport et par quartier." },
  { icon: CalendarDays, title: "Un agenda en ligne", text: "Vous publiez vos créneaux, vos clients réservent et paient sans échange de messages." },
  { icon: CreditCard, title: "Un paiement garanti", text: "Le client règle à la réservation. Vous êtes payé dès que vous saisissez son code." },
  { icon: BadgeCheck, title: "Le badge vérifié", text: "Vos diplômes contrôlés rassurent et vous distinguent des profils non qualifiés." },
];

const ONBOARDING = [
  "Créez votre compte coach",
  "Envoyez vos diplômes et votre carte professionnelle",
  "Reliez votre compte bancaire avec Stripe",
  "Choisissez votre formule et publiez votre profil",
];

export default function DevenirCoachPage() {
  return (
    <>
      <section className="border-b border-line">
        <Container className="grid items-center gap-12 py-14 lg:grid-cols-2 lg:py-20">
          <div>
            <Eyebrow>Pour les coachs</Eyebrow>
            <h1 className="mt-4 text-[40px] leading-[1.06] font-semibold sm:text-[52px]">
              Concentrez-vous sur vos séances. TrainIT s&apos;occupe du reste.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-body">
              Réservations, paiements et visibilité locale, réunis dans un seul outil pensé pour les coachs
              diplômés.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/inscription?role=coach" size="lg">
                Créer mon profil coach
              </ButtonLink>
              <ButtonLink href="#formules" variant="outline" size="lg">
                Voir les formules
              </ButtonLink>
            </div>
          </div>
          <Photo
            className="aspect-[4/3] w-full"
            alt="Un coach prépare sa séance"
            caption="Photo : coach en séance individuelle, en salle"
            priority
          />
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="border-t border-line-strong pt-6">
              <Icon className="size-6 text-club" strokeWidth={1.5} aria-hidden />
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
                <span className="w-6 text-sm font-semibold text-muted">0{index + 1}</span>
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
