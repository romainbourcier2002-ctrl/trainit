import { CalendarPlus, Clock, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PinCard } from "@/components/booking/pin-card";
import { Card, LoadingCard, PageTitle } from "@/components/dashboard/shell";
import { requireUser } from "@/lib/auth";
import { canAthleteCancel } from "@/lib/booking/escrow";
import { bookingFor } from "@/lib/data/bookings";
import { LOCATION_LABELS } from "@/lib/data/types";
import { BOOKING_STATUS_LABELS } from "@/lib/format";
import { formatEuros } from "@/lib/pricing";
import { createClient } from "@/lib/supabase/server";
import { formatHour, formatLongDate } from "@/lib/time/paris";
import { CancelForm, ReviewForm } from "./forms";

export default function BookingPage({ params }: PageProps<"/espace-sportif/reservations/[id]">) {
  return (
    <>
      <Link href="/espace-sportif" className="text-sm text-body hover:text-ink">
        ← Mes séances
      </Link>
      <Suspense fallback={<LoadingCard />}>
        <BookingDetail params={params} />
      </Suspense>
    </>
  );
}

async function BookingDetail({ params }: Pick<PageProps<"/espace-sportif/reservations/[id]">, "params">) {
  const { id } = await params;
  const user = await requireUser("athlete");
  const booking = await bookingFor(id, user.id);
  if (!booking || booking.athlete_id !== user.id) notFound();

  const supabase = await createClient();
  const { data: pin } =
    booking.status === "confirmed"
      ? await supabase.from("booking_pins").select("pin").eq("booking_id", booking.id).maybeSingle()
      : { data: null };
  const cancellable = canAthleteCancel(booking, booking.coachCancellationHours);

  return (
    <div className="mt-4">
      <PageTitle lead={`${booking.serviceTitle} avec ${booking.coachName}`}>
        <span className="first-letter:uppercase">
          {formatLongDate(booking.starts_at)} à {formatHour(booking.starts_at)}
        </span>
      </PageTitle>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="grid content-start gap-4">
          {pin ? <PinCard pin={pin.pin} /> : null}

          {booking.status === "completed" && !booking.hasReview ? (
            <Card>
              <h2 className="text-lg font-semibold">Comment s&apos;est passée votre séance ?</h2>
              <p className="mt-1 mb-5 text-sm text-muted">Votre avis aide les autres sportifs à choisir.</p>
              <ReviewForm bookingId={booking.id} />
            </Card>
          ) : null}

          {booking.status === "confirmed" ? (
            <Card>
              <h2 className="text-lg font-semibold">Annuler la séance</h2>
              {cancellable ? (
                <>
                  <p className="mt-1 mb-5 text-sm text-body">
                    Annulation gratuite jusqu&apos;à {booking.coachCancellationHours} h avant la séance. Vous êtes
                    remboursé intégralement.
                  </p>
                  <CancelForm bookingId={booking.id} />
                </>
              ) : (
                <p className="mt-1 text-sm text-body">
                  Le délai d&apos;annulation en ligne ({booking.coachCancellationHours} h) est passé. Contactez votre
                  coach ou le support TrainIT.
                </p>
              )}
            </Card>
          ) : null}
        </div>

        <Card className="self-start">
          <dl className="grid gap-4 text-[15px]">
            <div>
              <dt className="text-sm text-muted">Statut</dt>
              <dd className="font-semibold">{BOOKING_STATUS_LABELS[booking.status]}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Coach</dt>
              <dd className="font-semibold">
                <Link href={`/coachs/${booking.coachSlug}`} className="hover:underline">
                  {booking.coachName}
                </Link>
              </dd>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="size-4 text-muted" strokeWidth={1.75} aria-hidden /> {booking.durationMinutes} min
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="size-4 text-muted" strokeWidth={1.75} aria-hidden /> {LOCATION_LABELS[booking.locationType]}
            </div>
            <div>
              <dt className="text-sm text-muted">Payé</dt>
              <dd className="font-semibold">{formatEuros(booking.price_cents)}</dd>
            </div>
          </dl>
          {booking.status === "confirmed" ? (
            <a
              href={`/api/reservations/${booking.id}/agenda`}
              className="mt-6 flex items-center gap-2 text-sm font-semibold text-ink underline underline-offset-4"
            >
              <CalendarPlus className="size-4" strokeWidth={1.75} aria-hidden /> Ajouter à mon agenda
            </a>
          ) : null}
          <p className="mt-4 flex items-center gap-2 text-sm text-muted">
            <Phone className="size-4" strokeWidth={1.75} aria-hidden /> Votre coach vous contacte avant la séance
            pour le lieu exact.
          </p>
        </Card>
      </div>
    </div>
  );
}
