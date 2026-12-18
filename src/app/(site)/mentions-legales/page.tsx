import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/legal-page";

export const metadata: Metadata = { title: "Mentions légales" };

export default function Page() {
  return (
    <LegalPage title="Mentions légales" updated="18 décembre 2026">
      <LegalSection title="Éditeur du site">
        <p>
          TrainIT est édité par [raison sociale], [forme juridique] au capital de [montant] €, immatriculée au RCS de
          [ville] sous le numéro [SIREN], dont le siège est situé [adresse], Bordeaux.
        </p>
        <p>Directeur de la publication : [nom]. Contact : [adresse e-mail de contact].</p>
      </LegalSection>
      <LegalSection title="Hébergement">
        <p>Le site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.</p>
        <p>
          Les données sont stockées par Supabase (base de données et fichiers) et les paiements sont traités par
          Stripe Payments Europe Ltd.
        </p>
      </LegalSection>
      <LegalSection title="Propriété intellectuelle">
        <p>
          Les textes, la marque TrainIT et l&apos;interface du site sont protégés. Toute reproduction sans
          autorisation est interdite. Les photos et textes des fiches coachs appartiennent à leurs auteurs.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
