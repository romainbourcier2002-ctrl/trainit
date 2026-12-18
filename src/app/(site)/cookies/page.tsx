import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/legal-page";

export const metadata: Metadata = { title: "Politique de cookies" };

export default function Page() {
  return (
    <LegalPage title="Politique de cookies" updated="18 décembre 2026">
      <LegalSection title="Cookies utilisés">
        <p>
          TrainIT utilise uniquement des cookies nécessaires au fonctionnement du site : ils gardent votre session
          ouverte quand vous êtes connecté. Ils ne servent ni à la publicité ni à la mesure d&apos;audience, et ne
          demandent donc pas votre consentement.
        </p>
        <p>Le paiement par Stripe peut déposer ses propres cookies de sécurité pendant le paiement.</p>
      </LegalSection>
      <LegalSection title="Mesure d'audience">
        <p>
          Si un outil de mesure d&apos;audience est ajouté plus tard, un bandeau vous permettra de l&apos;accepter, de le
          refuser ou de le personnaliser, et cette page sera mise à jour.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
