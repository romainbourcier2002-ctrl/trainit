import { CalendarClock } from "lucide-react";
import { Suspense } from "react";
import { Container } from "@/components/ui/container";
import { requireUser } from "@/lib/auth";

// TODO(parcours réservation): slot picker for the chosen service, then the
// createBooking server action (src/lib/actions/booking.ts) sends the athlete
// to Stripe Checkout.
export default function ReserverPage({ params }: PageProps<"/reserver/[slug]">) {
  return (
    <Container className="max-w-2xl py-16">
      <div className="rounded-5xl bg-card p-10 text-center ring-1 ring-line">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-lime">
          <CalendarClock className="size-6" aria-hidden />
        </span>
        <h1 className="mt-6 font-display text-4xl font-extrabold">Choisis ton créneau</h1>
        <Suspense fallback={null}>
          <Gate params={params} />
        </Suspense>
      </div>
    </Container>
  );
}

async function Gate({ params }: Pick<PageProps<"/reserver/[slug]">, "params">) {
  await params;
  await requireUser("athlete");
  return <p className="mt-4 text-muted">Le choix du créneau arrive très bientôt.</p>;
}
