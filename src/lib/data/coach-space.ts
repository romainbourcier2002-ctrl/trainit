import "server-only";
import { createClient } from "@/lib/supabase/server";
import type { AvailabilitySlotRow, CoachRow, DiplomaRow, ServiceRow } from "@/lib/supabase/types";

export type ActivationStep = { key: string; label: string; hint: string; href: string; done: boolean };

export type CoachSpace = {
  coach: CoachRow | null;
  services: ServiceRow[];
  slots: AvailabilitySlotRow[];
  diplomas: DiplomaRow[];
  steps: ActivationStep[];
  /** Visible in search: all steps done, verified by TrainIT, switched on. */
  isLive: boolean;
};

/** Everything the coach space needs, read with the coach's own session (RLS). */
export async function getCoachSpace(userId: string): Promise<CoachSpace> {
  const supabase = await createClient();
  const now = new Date().toISOString();
  const [coach, services, slots, diplomas] = await Promise.all([
    supabase.from("coaches").select("*").eq("id", userId).maybeSingle(),
    supabase.from("services").select("*").eq("coach_id", userId).order("price_cents"),
    supabase
      .from("availability_slots")
      .select("*")
      .eq("coach_id", userId)
      .gte("starts_at", now)
      .order("starts_at")
      .limit(300),
    supabase.from("diplomas").select("*").eq("coach_id", userId).order("created_at", { ascending: false }),
  ]);

  const row = coach.data;
  const subscribed = row?.subscription_status === "active" || row?.subscription_status === "trialing";
  const steps: ActivationStep[] = [
    {
      key: "profil",
      label: "Compléter mon profil",
      hint: "Nom affiché, photo, accroche, sports et quartier.",
      href: "/espace-coach/profil",
      done: Boolean(row?.display_name && row.headline && row.sports.length && row.photo_path),
    },
    {
      key: "prestations",
      label: "Ajouter mes prestations",
      hint: "Au moins une séance avec sa durée et son prix.",
      href: "/espace-coach/prestations",
      done: (services.data ?? []).some((service) => service.is_active),
    },
    {
      key: "creneaux",
      label: "Ouvrir mes créneaux",
      hint: "Les sportifs réservent directement sur vos disponibilités.",
      href: "/espace-coach/agenda",
      done: (slots.data ?? []).length > 0,
    },
    {
      key: "diplomes",
      label: "Envoyer mes diplômes",
      hint: "Nous les vérifions avant de publier votre profil.",
      href: "/espace-coach/diplomes",
      done: (diplomas.data ?? []).length > 0,
    },
    {
      key: "paiements",
      label: "Activer mes paiements",
      hint: "Identité et IBAN chez Stripe, environ 5 minutes.",
      href: "/espace-coach/paiements",
      done: Boolean(row?.stripe_charges_enabled),
    },
    {
      key: "formule",
      label: "Choisir ma formule",
      hint: "Starter, Essentiel ou Premium. Sans engagement.",
      href: "/espace-coach/abonnement",
      done: subscribed,
    },
  ];

  return {
    coach: row,
    services: services.data ?? [],
    slots: slots.data ?? [],
    diplomas: diplomas.data ?? [],
    steps,
    isLive: Boolean(
      row && steps.every((step) => step.done) && row.verification_status === "verified" && row.is_published,
    ),
  };
}
