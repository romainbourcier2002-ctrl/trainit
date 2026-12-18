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
    { done: Boolean(coach?.headline && coach.sports.length), label: "Compléter votre profil", href: "/espace-coach/profil" },
    { done: (diplomaCount ?? 0) > 0, label: "Envoyer vos diplômes", href: "/espace-coach/diplomes" },
    { done: Boolean(coach?.stripe_charges_enabled), label: "Activer vos paiements", href: "/espace-coach/paiements" },
    {
      done: coach?.subscription_status === "active" || coach?.subscription_status === "trialing",
      label: "Choisir votre formule",
      href: "/espace-coach/abonnement",
    },
    { done: coach?.verification_status === "verified", label: "Vérification par TrainIT", href: "/espace-coach/diplomes" },
  ];

  const doneCount = steps.filter((step) => step.done).length;

  return (
    <>
      <PageTitle lead="Encore quelques étapes avant vos premières réservations.">
        Bonjour {user.profile.first_name ?? ""}
      </PageTitle>
      <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
        <Card>
          <ol className="space-y-2">
            {steps.map((step, index) => (
              <li key={step.label}>
                <Link
                  href={step.href}
                  className="flex items-center gap-4 rounded-[8px] px-3 py-3.5 transition-colors hover:bg-linen"
                >
                  {step.done ? (
                    <CheckCircle2 className="size-5 text-club" strokeWidth={1.5} aria-label="Fait" />
                  ) : (
                    <Circle className="size-5 text-line-strong" strokeWidth={1.5} aria-label="À faire" />
                  )}
                  <span className={step.done ? "flex-1 text-muted line-through" : "flex-1 font-semibold"}>
                    {index + 1}. {step.label}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </Card>
        <div className="flex flex-col justify-between rounded-[12px] bg-linen p-6">
          <p className="text-sm text-muted">Profil complété à</p>
          <p className="text-[48px] font-semibold tracking-[-0.03em]">
            {Math.round((doneCount / steps.length) * 100)}%
          </p>
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-stone">
            <div className="h-full rounded-full bg-club" style={{ width: `${(doneCount / steps.length) * 100}%` }} />
          </div>
        </div>
      </div>
    </>
  );
}
