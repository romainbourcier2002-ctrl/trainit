import type { Metadata } from "next";
import { PricingTable } from "@/components/pricing-table";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Tarifs coachs",
  description: "Abonnements TrainIT pour les coachs sportifs : Starter, Essentiel et Premium. Gratuit pour les sportifs.",
};

export default function TarifsPage() {
  return (
    <Container className="py-16">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-bold tracking-tight">Des tarifs simples pour les coachs</h1>
        <p className="mt-4 text-lg text-muted">
          Un abonnement mensuel sans engagement. TrainIT reste gratuit pour les sportifs.
        </p>
      </div>
      <div className="mt-14">
        <PricingTable />
      </div>
    </Container>
  );
}
