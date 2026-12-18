import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/legal-page";

export const metadata: Metadata = { title: "Conditions générales de vente" };

export default function Page() {
  return (
    <LegalPage title="Conditions générales de vente" updated="18 décembre 2026">
      <LegalSection title="1. Séances réservées par les sportifs">
        <ul>
          <li>Le prix de chaque séance est fixé par le coach et affiché avant le paiement. TrainIT ne prélève aucun frais au sportif.</li>
          <li>Le paiement se fait par carte via Stripe au moment de la réservation.</li>
          <li>
            Le montant est conservé par TrainIT jusqu&apos;à la fin de la séance. Il est versé au coach quand celui-ci
            saisit le code que le sportif lui donne.
          </li>
        </ul>
      </LegalSection>
      <LegalSection title="2. Annulation et remboursement">
        <ul>
          <li>
            Le sportif peut annuler depuis son espace jusqu&apos;au délai fixé par le coach (12, 24 ou 48 heures avant la
            séance, affiché lors de la réservation). Il est alors remboursé intégralement.
          </li>
          <li>Passé ce délai, l&apos;annulation se règle avec le coach ou le support TrainIT.</li>
          <li>Si le coach annule, le sportif est remboursé intégralement.</li>
          <li>
            Si aucun code n&apos;a été saisi 72 heures après la fin de la séance, TrainIT contacte les deux parties et
            décide soit de payer le coach, soit de rembourser le sportif.
          </li>
          <li>Un remboursement apparaît sur la carte sous 5 à 10 jours ouvrés.</li>
        </ul>
      </LegalSection>
      <LegalSection title="3. Abonnements des coachs">
        <ul>
          <li>Formules mensuelles : Starter 39 €, Essentiel 49 €, Premium 69 € par mois, TTC.</li>
          <li>Aucune commission n&apos;est prélevée sur les séances.</li>
          <li>L&apos;abonnement est sans engagement. Il est reconduit chaque mois et peut être résilié à tout moment, avec effet à la fin du mois en cours.</li>
          <li>Les fonctionnalités marquées « Bientôt » ne sont pas encore disponibles et ne sont pas facturées en supplément.</li>
        </ul>
      </LegalSection>
      <LegalSection title="4. Droit de rétractation">
        <p>
          [À faire valider : le sportif qui réserve une séance à une date déterminée ne bénéficie pas du droit de
          rétractation (article L221-28 du Code de la consommation), les conditions d&apos;annulation ci-dessus
          s&apos;appliquent.]
        </p>
      </LegalSection>
      <LegalSection title="5. Réclamations">
        <p>Toute réclamation est à adresser à [adresse e-mail de contact]. Médiateur de la consommation : [nom et site du médiateur].</p>
      </LegalSection>
    </LegalPage>
  );
}
