import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/legal-page";

export const metadata: Metadata = { title: "Conditions générales d'utilisation" };

export default function Page() {
  return (
    <LegalPage title="Conditions générales d'utilisation" updated="18 décembre 2026">
      <LegalSection title="1. Objet">
        <p>
          TrainIT est une plateforme qui met en relation des sportifs avec des coachs sportifs diplômés, et permet de
          réserver et de payer des séances en ligne. TrainIT n&apos;est pas partie au contrat de coaching conclu entre
          le sportif et le coach.
        </p>
      </LegalSection>
      <LegalSection title="2. Comptes">
        <ul>
          <li>Le compte sportif est gratuit. Il permet de réserver, payer, annuler et noter des séances.</li>
          <li>
            Le compte coach donne accès à un espace professionnel. Sa page publique n&apos;est visible qu&apos;après
            la vérification de ses diplômes par TrainIT et la souscription d&apos;une formule.
          </li>
          <li>Chaque utilisateur est responsable de la confidentialité de son mot de passe.</li>
        </ul>
      </LegalSection>
      <LegalSection title="3. Vérification des coachs">
        <p>
          Le coach transmet ses diplômes et, le cas échéant, sa carte professionnelle d&apos;éducateur sportif. TrainIT
          contrôle ces documents avant de publier son profil et peut suspendre un profil en cas de doute. Le coach
          reste seul responsable de ses qualifications, de son assurance et de ses obligations légales.
        </p>
      </LegalSection>
      <LegalSection title="4. Code de séance">
        <p>
          Chaque réservation payée génère un code à 6 chiffres visible uniquement par le sportif. Le sportif le donne
          au coach à la fin de la séance. Le coach le saisit dans son espace, ce qui déclenche son paiement. Le
          sportif ne doit pas communiquer son code avant la fin de la séance.
        </p>
      </LegalSection>
      <LegalSection title="5. Avis">
        <p>
          Seul un sportif dont la séance a été validée par code peut publier un avis, une fois par séance. TrainIT
          peut masquer un avis injurieux, hors sujet ou contraire à la loi.
        </p>
      </LegalSection>
      <LegalSection title="6. Responsabilité">
        <p>
          TrainIT fournit la plateforme et le paiement sécurisé. Le déroulement de la séance relève de la
          responsabilité du coach. Le sportif s&apos;assure que son état de santé lui permet la pratique choisie.
        </p>
      </LegalSection>
      <LegalSection title="7. Droit applicable">
        <p>Les présentes conditions sont soumises au droit français. Contact : [adresse e-mail de contact].</p>
      </LegalSection>
    </LegalPage>
  );
}
