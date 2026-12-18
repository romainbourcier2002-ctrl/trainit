import { ArrowRight, BadgeCheck, CalendarDays, CreditCard, TrendingUp } from "lucide-react";
import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { PricingTable } from "@/components/pricing-table";
import { ButtonLink } from "@/components/ui/button";
import { Container, Eyebrow } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Devenir coach sur TrainIT",
  description:
    "Coachs sportifs diplômés de Bordeaux : recevez des réservations en ligne, soyez payé après chaque séance et gardez 100 % de vos revenus.",
};

const BENEFITS = [
  { icon: TrendingUp, title: "Plus de clients", text: "Les sportifs de Bordeaux te trouvent par sport et par quartier." },
  { icon: CalendarDays, title: "Agenda en ligne", text: "Tu publies tes créneaux, ils réservent et paient. Sans aller-retour de messages." },
  { icon: CreditCard, title: "Paiement garanti", text: "Le client paie à la réservation. Tu es payé dès que tu saisis son code." },
  { icon: BadgeCheck, title: "Badge vérifié", text: "Tes diplômes contrôlés rassurent et te démarquent des profils non qualifiés." },
];

const ONBOARDING = [
  { title: "Crée ton compte", time: "1 min" },
  { title: "Envoie tes diplômes et ta carte pro", time: "3 min" },
  { title: "Relie ton compte bancaire avec Stripe", time: "5 min" },
  { title: "Choisis ta formule et publie ton profil", time: "1 min" },
];

export default function DevenirCoachPage() {
  return (
    <>
      <PageHero
        eyebrow="Pour les coachs"
        title={
          <>
            Moins d&apos;admin. <span className="text-lime">Plus de séances.</span>
          </>
        }
        lead="TrainIT gère tes réservations et tes paiements. Toi, tu coaches."
      >
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/inscription?role=coach" variant="lime" size="lg">
            Créer mon profil coach <ArrowRight className="size-4" />
          </ButtonLink>
          <ButtonLink href="#formules" variant="outline-light" size="lg">
            Voir les formules
          </ButtonLink>
        </div>
      </PageHero>

      <section className="py-16 sm:py-24">
        <Container className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-4xl bg-card p-7 ring-1 ring-line">
              <span className="grid size-12 place-items-center rounded-2xl bg-lime">
                <Icon className="size-5" aria-hidden />
              </span>
              <h2 className="mt-6 font-display text-xl font-bold">{title}</h2>
              <p className="mt-2 leading-relaxed text-muted">{text}</p>
            </article>
          ))}
        </Container>
      </section>

      <section className="pb-16 sm:pb-24">
        <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <Eyebrow>Inscription</Eyebrow>
            <h2 className="mt-4 font-display text-4xl leading-[1.02] font-extrabold sm:text-5xl">
              En ligne en 10 minutes.
            </h2>
            <p className="mt-4 text-lg text-muted">
              On vérifie tes diplômes, puis ton profil apparaît dans les recherches.
            </p>
          </div>
          <ol className="space-y-3">
            {ONBOARDING.map((step, index) => (
              <li key={step.title} className="flex items-center gap-5 rounded-3xl bg-card p-5 ring-1 ring-line">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-ink font-display font-bold text-lime">
                  {index + 1}
                </span>
                <span className="flex-1 font-semibold">{step.title}</span>
                <span className="rounded-full bg-paper px-3 py-1 text-xs font-medium text-muted">{step.time}</span>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="formules" className="scroll-mt-24 pb-16 sm:pb-24">
        <Container>
          <h2 className="mb-10 font-display text-4xl font-extrabold sm:text-5xl">Choisis ta formule</h2>
          <PricingTable />
        </Container>
      </section>
    </>
  );
}
