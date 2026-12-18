import { Suspense } from "react";
import { Container } from "@/components/ui/container";
import { requireUser } from "@/lib/auth";

// TODO(parcours réservation): slot picker for the chosen service, then the
// createBooking server action (src/lib/actions/booking.ts) sends the athlete
// to Stripe Checkout.
export default function ReserverPage({ params }: PageProps<"/reserver/[slug]">) {
  return (
    <Container className="max-w-2xl py-16">
      <h1 className="text-3xl font-bold tracking-tight">Réserver une séance</h1>
      <Suspense fallback={null}>
        <Gate params={params} />
      </Suspense>
    </Container>
  );
}

async function Gate({ params }: Pick<PageProps<"/reserver/[slug]">, "params">) {
  await params;
  await requireUser("athlete");
  return (
    <p className="mt-6 text-muted">
      Le choix du créneau arrive à la prochaine étape du développement.
    </p>
  );
}
