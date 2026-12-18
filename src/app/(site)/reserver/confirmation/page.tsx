import { CalendarPlus, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import { PinCard } from "@/components/booking/pin-card";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { requireUser } from "@/lib/auth";
import { bookingFor } from "@/lib/data/bookings";
import { LOCATION_LABELS } from "@/lib/data/types";
import { formatEuros } from "@/lib/pricing";
import { createClient } from "@/lib/supabase/server";
import { formatHour, formatLongDate } from "@/lib/time/paris";

export const metadata: Metadata = { title: "Réservation confirmée", robots: { index: false } };

export default function ConfirmationPage({ searchParams }: PageProps<"/reserver/confirmation">) {
  return (
    <div className="bg-linen">
      <Container className="max-w-[720px] py-14">
        <Suspense fallback={<div className="h-96 animate-pulse rounded-[12px] bg-white" />}>
          <Confirmation searchParams={searchParams} />
        </Suspense>
      </Container>
    </div>
  );
}

async function Confirmation({ searchParams }: Pick<PageProps<"/reserver/confirmation">, "searchParams">) {
  const { reservation } = await searchParams;
  const user = await requireUser("athlete");
  const booking = typeof reservation === "string" ? await bookingFor(reservation, user.id) : null;
  if (!booking) {
    return (
      <div className="rounded-[12px] border border-line bg-white p-8 text-center">
        <p className="text-lg font-semibold">Réservation introuvable.</p>
        <ButtonLink href="/espace-sportif" className="mt-6">
          Voir mes séances
        </ButtonLink>
      </div>
    );
  }

  const paid = booking.status === "confirmed";
  const supabase = await createClient();
  const { data: pin } = paid
    ? await supabase.from("booking_pins").select("pin").eq("booking_id", booking.id).maybeSingle()
    : { data: null };

  return (
    <div className="grid gap-4">
      <div className="rounded-[12px] border border-line bg-white p-8">
        <CheckCircle2 className="size-10" strokeWidth={1.5} aria-hidden />
        <h1 className="mt-4 text-[32px] font-semibold">
          {paid ? "Votre séance est réservée" : "Paiement en cours de confirmation"}
        </h1>
        <p className="mt-2 text-body">
          {paid
            ? "Vous allez recevoir une confirmation par e-mail."
            : "Cela prend quelques secondes. Actualisez la page si ce message reste affiché."}
        </p>
        <dl className="mt-8 grid gap-3 border-t border-line pt-6 text-[15px] sm:grid-cols-2">
          <div>
            <dt className="text-sm text-muted">Date</dt>
            <dd className="font-semibold first-letter:uppercase">
              {formatLongDate(booking.starts_at)} à {formatHour(booking.starts_at)}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Coach</dt>
            <dd className="font-semibold">{booking.coachName}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Prestation</dt>
            <dd className="font-semibold">
              {booking.serviceTitle} · {LOCATION_LABELS[booking.locationType]}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Payé</dt>
            <dd className="font-semibold">{formatEuros(booking.price_cents)}</dd>
          </div>
        </dl>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <ButtonLink href={`/espace-sportif/reservations/${booking.id}`}>Voir ma réservation</ButtonLink>
          {paid ? (
            <a
              href={`/api/reservations/${booking.id}/agenda`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink underline underline-offset-4"
            >
              <CalendarPlus className="size-4" strokeWidth={1.75} aria-hidden /> Ajouter à mon agenda
            </a>
          ) : null}
        </div>
      </div>
      {pin ? <PinCard pin={pin.pin} /> : null}
    </div>
  );
}
