import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { PricingTable } from "@/components/pricing-table";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Tarifs coachs",
  description:
    "Abonnements TrainIT pour les coachs sportifs : Starter 39 €, Essentiel 49 €, Premium 69 € par mois. Sans commission sur les séances. Gratuit pour les sportifs.",
};

const NOTES = [
  { title: "Aucune commission", text: "Vous conservez l'intégralité du prix de vos séances." },
  { title: "Sans engagement", text: "Vous changez de formule ou arrêtez quand vous le souhaitez." },
  { title: "Gratuit pour vos clients", text: "Aucun frais de service n'est facturé aux sportifs." },
];

export default function TarifsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Tarifs coachs"
        title="Des formules transparentes pour développer votre activité"
        lead="Choisissez le plan adapté à vos besoins et concentrez-vous sur l'essentiel : vos coachings. Aucune commission sur vos séances."
      />
      <Container className="py-16">
        <PricingTable />
        <div className="mt-16 grid gap-8 border-t border-line pt-10 sm:grid-cols-3">
          {NOTES.map((note) => (
            <div key={note.title}>
              <h2 className="text-lg font-semibold">{note.title}</h2>
              <p className="mt-1 leading-relaxed text-body">{note.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}
