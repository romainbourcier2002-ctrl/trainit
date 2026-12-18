import { Suspense } from "react";
import { Card, LoadingCard, PageTitle } from "@/components/dashboard/shell";
import { Button } from "@/components/ui/button";
import { startPayoutOnboarding } from "@/lib/actions/coach";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

export default function PaymentsPage() {
  return (
    <>
      <PageTitle lead="TrainIT utilise Stripe pour vous verser le prix de vos séances.">Paiements</PageTitle>
      <Suspense fallback={<LoadingCard />}>
        <PayoutStatus />
      </Suspense>
    </>
  );
}

async function PayoutStatus() {
  const user = await requireUser("coach");
  const supabase = await createClient();
  const { data: coach } = await supabase
    .from("coaches")
    .select("stripe_account_id, stripe_charges_enabled")
    .eq("id", user.id)
    .maybeSingle();

  return (
    <Card>
      {coach?.stripe_charges_enabled ? (
        <p className="font-medium text-action-text">Vos paiements sont activés.</p>
      ) : (
        <>
          <p className="text-sm text-muted">
            Pour recevoir vos paiements, Stripe a besoin de votre identité et de votre IBAN. Comptez environ
            5 minutes.
          </p>
          <form action={startPayoutOnboarding} className="mt-4">
            <Button type="submit">
              {coach?.stripe_account_id ? "Reprendre l'activation" : "Activer mes paiements"}
            </Button>
          </form>
        </>
      )}
    </Card>
  );
}
