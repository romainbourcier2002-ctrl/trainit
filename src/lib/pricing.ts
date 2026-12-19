import type { Pack } from "@/lib/data/types";
import type { SubscriptionPlan } from "@/lib/supabase/types";

export type PlanFeature = { label: string; soon?: boolean };

export type Plan = {
  id: SubscriptionPlan;
  name: string;
  priceEuros: number;
  tagline: string;
  features: PlanFeature[];
  /** Active services allowed; null = unlimited. */
  maxServices: number | null;
  highlighted?: boolean;
  /** Env var holding the Stripe Price id for this plan. */
  stripePriceEnv: string;
};

// Monthly coach subscriptions. Athletes never pay to use the site.
// No commission on sessions: revenue comes from coach subscriptions only.
// Feature lists from Romain's « Modifications Page Tarifs ». Features not
// built yet are marked « Bientôt » (decided 18 Dec 2026).
export const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    priceEuros: 39,
    tagline: "L'essentiel pour lancer votre activité et gérer vos premières réservations facilement.",
    features: [
      { label: "Page TrainIT personnalisée (bio, photo, services)" },
      { label: "Réservation directe en ligne" },
      { label: "Gestion du planning et des créneaux" },
      { label: "Paiements sécurisés en ligne" },
      { label: "Notifications automatiques (rappel, annulation, confirmation)", soon: true },
      { label: "Jusqu'à 3 services configurables" },
    ],
    maxServices: 3,
    stripePriceEnv: "STRIPE_PRICE_STARTER",
  },
  {
    id: "essentiel",
    name: "Essentiel",
    priceEuros: 49,
    tagline: "L'outil complet pour les coachs indépendants en pleine croissance.",
    features: [
      { label: "Tout le plan Starter" },
      { label: "Tableau de bord simplifié (revenus, séances)" },
      { label: "Jusqu'à 10 services configurables" },
      { label: "Profil mis en avant dans les recherches locales", soon: true },
      { label: "Réservations de groupe et séances collectives", soon: true },
      { label: "Suivi des paiements et relances automatiques", soon: true },
    ],
    maxServices: 10,
    highlighted: true,
    stripePriceEnv: "STRIPE_PRICE_ESSENTIEL",
  },
  {
    id: "premium",
    name: "Premium",
    priceEuros: 69,
    tagline: "Pour les coachs confirmés ou les studios qui veulent tout centraliser.",
    features: [
      { label: "Tout le plan Essentiel" },
      { label: "Services illimités" },
      { label: "Suivi client avancé (historique, notes, progression)", soon: true },
      { label: "Tableaux de bord détaillés (revenus, récurrence, top clients)", soon: true },
      { label: "Messagerie intégrée avec vos clients", soon: true },
      { label: "Comptes multi-coachs et rôles", soon: true },
      { label: "Export des données (CSV, Excel)", soon: true },
    ],
    maxServices: null,
    stripePriceEnv: "STRIPE_PRICE_PREMIUM",
  },
];

export function getPlan(id: string): Plan | undefined {
  return PLANS.find((plan) => plan.id === id);
}

export function formatEuros(cents: number): string {
  // "45 €" for whole euros, "42,50 €" otherwise.
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100);
}

/** "Valable 4 mois · soit 50 € la séance" */
export function packDetails(pack: Pack) {
  const unit = Math.round(pack.priceCents / pack.sessionCount);
  return `Valable ${pack.validityMonths} mois · soit ${formatEuros(unit)} la séance`;
}
