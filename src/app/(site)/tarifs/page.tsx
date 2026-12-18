import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { PricingTable } from "@/components/pricing-table";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Tarifs coachs",
  description:
    "Abonnements TrainIT pour les coachs sportifs : Starter 39 €, Essentiel 49 €, Premium 69 € par mois. Sans commission sur les séances. Gratuit pour les sportifs.",
};

const NOTES = [
  { title: "0 % de commission", text: "Tu gardes 100 % du prix de tes séances." },
  { title: "Sans engagement", text: "Tu changes de formule ou tu arrêtes quand tu veux." },
  { title: "Gratuit pour tes clients", text: "Aucun frais de service côté sportif." },
];

export default function TarifsPage() {
  return (
    <>
      <PageHero
        eyebrow="Tarifs coachs"
        title={
          <>
            Un abonnement. <span className="text-lime">Zéro commission.</span>
          </>
        }
        lead="Tu paies un prix fixe chaque mois et tu gardes l'intégralité de ce que paient tes clients."
      />
      <Container className="-mt-10 pb-8 sm:-mt-14">
        <PricingTable />
      </Container>
      <Container className="grid gap-4 py-16 sm:grid-cols-3">
        {NOTES.map((note) => (
          <div key={note.title} className="rounded-4xl bg-card p-7 ring-1 ring-line">
            <p className="font-display text-xl font-bold">{note.title}</p>
            <p className="mt-2 text-muted">{note.text}</p>
          </div>
        ))}
      </Container>
    </>
  );
}
