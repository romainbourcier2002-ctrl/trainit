import type { SubscriptionPlan } from "@/lib/supabase/types";

export type Plan = {
  id: SubscriptionPlan;
  name: string;
  priceEuros: number;
  tagline: string;
  features: string[];
  highlighted?: boolean;
  /** Env var holding the Stripe Price id for this plan. */
  stripePriceEnv: string;
};

// Monthly coach subscriptions. Athletes never pay to use the site.
// No commission on sessions: revenue comes from coach subscriptions only.
// TODO(pricing): feature lists per plan are still to be confirmed.
export const PLANS: Plan[] = [
  {
    id: "starter",
    name: "Starter",
    priceEuros: 39,
    tagline: "Pour lancer votre activité en ligne",
    features: [
      "Profil coach vérifié",
      "Agenda et réservations en ligne",
      "Paiements garantis par code",
      "0 % de commission",
    ],
    stripePriceEnv: "STRIPE_PRICE_STARTER",
  },
  {
    id: "essentiel",
    name: "Essentiel",
    priceEuros: 49,
    tagline: "Pour développer votre clientèle",
    features: [
      "Tout Starter",
      "Mise en avant dans la recherche",
      "Statistiques de votre activité",
    ],
    highlighted: true,
    stripePriceEnv: "STRIPE_PRICE_ESSENTIEL",
  },
  {
    id: "premium",
    name: "Premium",
    priceEuros: 69,
    tagline: "Pour les coachs à plein temps",
    features: [
      "Tout Essentiel",
      "Visibilité maximale à Bordeaux",
      "Support prioritaire",
    ],
    stripePriceEnv: "STRIPE_PRICE_PREMIUM",
  },
];

export function getPlan(id: string): Plan | undefined {
  return PLANS.find((plan) => plan.id === id);
}

export function formatEuros(cents: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(cents / 100);
}
