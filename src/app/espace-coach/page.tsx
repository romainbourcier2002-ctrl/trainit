import { CheckCircle2, Circle } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { Card, LoadingCard, PageTitle } from "@/components/dashboard/shell";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

export default function CoachHomePage() {
  return (
    <Suspense fallback={<LoadingCard />}>
      <CoachHome />
    </Suspense>
  );
}

async function CoachHome() {
  const user = await requireUser("coach");
  const supabase = await createClient();
  const { data: coach } = await supabase.from("coaches").select("*").eq("id", user.id).maybeSingle();
  const { count: diplomaCount } = await supabase
    .from("diplomas")
    .select("id", { count: "exact", head: true })
    .eq("coach_id", user.id);

  const steps = [
    { done: Boolean(coach?.headline && coach.sports.length), label: "Compléter mon profil", href: "/espace-coach/profil" },
    { done: (diplomaCount ?? 0) > 0, label: "Envoyer mes diplômes", href: "/espace-coach/diplomes" },
    { done: Boolean(coach?.stripe_charges_enabled), label: "Activer mes paiements", href: "/espace-coach/paiements" },
    {
      done: coach?.subscription_status === "active" || coach?.subscription_status === "trialing",
      label: "Choisir mon abonnement",
      href: "/espace-coach/abonnement",
    },
    { done: coach?.verification_status === "verified", label: "Vérification par TrainIT", href: "/espace-coach/diplomes" },
  ];

  return (
    <>
      <PageTitle lead="Suivez les étapes pour publier votre profil.">
        Bonjour {user.profile.first_name ?? ""} 👋
      </PageTitle>
      <Card>
        <ol className="space-y-3">
          {steps.map((step) => (
            <li key={step.label}>
              <Link href={step.href} className="flex items-center gap-3 rounded-xl p-2 hover:bg-surface">
                {step.done ? (
                  <CheckCircle2 className="size-5 text-success" aria-label="Fait" />
                ) : (
                  <Circle className="size-5 text-brand-300" aria-label="À faire" />
                )}
                <span className={step.done ? "text-muted line-through" : "font-medium"}>{step.label}</span>
              </Link>
            </li>
          ))}
        </ol>
      </Card>
    </>
  );
}
