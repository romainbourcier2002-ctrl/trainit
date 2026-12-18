import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/legal-page";

export const metadata: Metadata = { title: "Politique de confidentialité" };

export default function Page() {
  return (
    <LegalPage title="Politique de confidentialité" updated="18 décembre 2026">
      <LegalSection title="Données collectées">
        <ul>
          <li>Compte : prénom, nom, e-mail, téléphone, mot de passe chiffré.</li>
          <li>Réservations : séances, dates, montants, avis.</li>
          <li>Coachs : profil public, photo, diplômes et carte professionnelle (documents privés, consultés uniquement par TrainIT).</li>
          <li>Paiement : traité par Stripe. TrainIT ne voit jamais vos numéros de carte.</li>
          <li>Aucune donnée de santé n&apos;est demandée.</li>
        </ul>
      </LegalSection>
      <LegalSection title="Pourquoi">
        <p>
          Pour gérer votre compte, vos réservations et vos paiements, vérifier les coachs et vous envoyer les
          e-mails liés à vos séances. Base légale : l&apos;exécution du contrat et, pour la vérification des coachs,
          notre intérêt légitime à garantir des coachs qualifiés.
        </p>
      </LegalSection>
      <LegalSection title="Qui y a accès">
        <p>
          L&apos;équipe TrainIT et nos sous-traitants : Supabase (hébergement des données dans l&apos;Union
          européenne), Stripe (paiement) et Vercel (hébergement du site). Le coach voit le prénom, l&apos;initiale du
          nom et le téléphone du sportif qui réserve avec lui.
        </p>
      </LegalSection>
      <LegalSection title="Durée de conservation">
        <p>
          Pendant la durée du compte, puis 3 ans après la dernière activité. Les données de facturation sont
          conservées 10 ans, comme l&apos;exige la loi.
        </p>
      </LegalSection>
      <LegalSection title="Vos droits">
        <p>
          Vous pouvez accéder à vos données, les corriger, les supprimer ou vous opposer à leur traitement en écrivant
          à [adresse e-mail de contact]. Vous pouvez aussi saisir la CNIL (cnil.fr).
        </p>
      </LegalSection>
    </LegalPage>
  );
}
