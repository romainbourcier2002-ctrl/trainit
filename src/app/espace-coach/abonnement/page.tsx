import { Suspense } from "react";
import { Card, LoadingCard, PageTitle } from "@/components/dashboard/shell";
import { Button } from "@/components/ui/button";
import { startSubscription } from "@/lib/actions/coach";
import { requireUser } from "@/lib/auth";
import { PLANS } from "@/lib/pricing";
import { createClient } from "@/lib/supabase/server";

export default function SubscriptionPage() {
  return (
    <>
      <PageTitle lead="Sans engagement, résiliable à tout moment.">Abonnement</PageTitle>
      <Suspense fallback={<LoadingCard />}>
        <SubscriptionStatus />
      </Suspense>
    </>
  );
}

async function SubscriptionStatus() {
  const user = await requireUser("coach");
  const supabase = await createClient();
  const { data: coach } = await supabase
    .from("coaches")
    .select("subscription_plan, subscription_status")
    .eq("id", user.id)
    .maybeSingle();
  const active = coach?.subscription_status === "active" || coach?.subscription_status === "trialing";
  const current = PLANS.find((plan) => plan.id === coach?.subscription_plan);

  if (active && current) {
    return (
      <Card>
        <p>
          Formule actuelle : <strong>{current.name}</strong> ({current.priceEuros} € / mois)
        </p>
      </Card>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {PLANS.map((plan) => (
        <Card key={plan.id}>
          <h2 className="font-semibold">{plan.name}</h2>
          <p className="mt-2 text-2xl font-bold">{plan.priceEuros} € <span className="text-sm font-normal text-muted">/ mois</span></p>
          <form action={startSubscription} className="mt-4">
            <input type="hidden" name="plan" value={plan.id} />
            <Button type="submit" variant={plan.highlighted ? "primary" : "secondary"} className="w-full">
              Choisir
            </Button>
          </form>
        </Card>
      ))}
    </div>
  );
}
