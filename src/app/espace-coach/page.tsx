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
    { done: Boolean(coach?.headline && coach.sports.length), label: "Compléter ton profil", href: "/espace-coach/profil" },
    { done: (diplomaCount ?? 0) > 0, label: "Envoyer tes diplômes", href: "/espace-coach/diplomes" },
    { done: Boolean(coach?.stripe_charges_enabled), label: "Activer tes paiements", href: "/espace-coach/paiements" },
    {
      done: coach?.subscription_status === "active" || coach?.subscription_status === "trialing",
      label: "Choisir ta formule",
      href: "/espace-coach/abonnement",
    },
    { done: coach?.verification_status === "verified", label: "Vérification par TrainIT", href: "/espace-coach/diplomes" },
  ];

  const doneCount = steps.filter((step) => step.done).length;

  return (
    <>
      <PageTitle lead="Encore quelques étapes avant de recevoir tes premières réservations.">
        Salut {user.profile.first_name ?? ""} 👋
      </PageTitle>
      <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
        <Card>
          <ol className="space-y-2">
            {steps.map((step, index) => (
              <li key={step.label}>
                <Link
                  href={step.href}
                  className="flex items-center gap-4 rounded-2xl bg-card p-4 ring-1 ring-line transition hover:ring-ink"
                >
                  {step.done ? (
                    <CheckCircle2 className="size-6 fill-lime text-ink" aria-label="Fait" />
                  ) : (
                    <Circle className="size-6 text-line" aria-label="À faire" />
                  )}
                  <span className={step.done ? "flex-1 text-muted line-through" : "flex-1 font-semibold"}>
                    {index + 1}. {step.label}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </Card>
        <div className="grain flex flex-col justify-between rounded-3xl bg-ink p-6 text-white">
          <p className="text-sm text-white/60">Profil prêt à</p>
          <p className="font-display text-7xl font-extrabold text-lime">
            {Math.round((doneCount / steps.length) * 100)}%
          </p>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-lime" style={{ width: `${(doneCount / steps.length) * 100}%` }} />
          </div>
        </div>
      </div>
    </>
  );
}
