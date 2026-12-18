import { Suspense } from "react";
import { Card, LoadingCard, PageTitle } from "@/components/dashboard/shell";
import { requireUser } from "@/lib/auth";
import { canValidateSession } from "@/lib/booking/escrow";
import { coachBookings, type BookingView } from "@/lib/data/bookings";
import { LOCATION_LABELS } from "@/lib/data/types";
import { BOOKING_STATUS_LABELS } from "@/lib/format";
import { formatEuros } from "@/lib/pricing";
import { formatHour, formatLongDate } from "@/lib/time/paris";
import { ValidateSessionForm } from "./validate-form";

export default function CoachSessionsPage() {
  return (
    <>
      <PageTitle lead="En fin de séance, saisissez le code que vous donne le sportif : le paiement part aussitôt.">
        Séances
      </PageTitle>
      <Suspense fallback={<LoadingCard />}>
        <SessionList />
      </Suspense>
    </>
  );
}

async function SessionList() {
  const user = await requireUser("coach");
  const bookings = await coachBookings(user.id);
  const now = new Date();
  const upcoming = bookings.filter((booking) => booking.status === "confirmed" && new Date(booking.ends_at) > now);
  const past = bookings.filter((booking) => !upcoming.includes(booking)).reverse();

  if (!bookings.length) {
    return <Card><p className="text-body">Aucune séance pour le moment.</p></Card>;
  }
  return (
    <div className="grid gap-10">
      <Group title="À venir et en cours" bookings={upcoming} now={now} />
      <Group title="Passées" bookings={past} now={now} />
    </div>
  );
}

function Group({ title, bookings, now }: { title: string; bookings: BookingView[]; now: Date }) {
  if (!bookings.length) return null;
  return (
    <section>
      <h2 className="mb-4 text-xl font-semibold">{title}</h2>
      <ul className="grid gap-3">
        {bookings.map((booking) => (
          <li key={booking.id}>
            <Card>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-semibold first-letter:uppercase">
                    {formatLongDate(booking.starts_at)} à {formatHour(booking.starts_at)} · {booking.athleteName}
                  </p>
                  <p className="text-sm text-muted">
                    {booking.serviceTitle} · {LOCATION_LABELS[booking.locationType]}
                    {booking.athletePhone ? ` · ${booking.athletePhone}` : ""}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{formatEuros(booking.price_cents)}</p>
                  <p className="text-sm text-muted">{BOOKING_STATUS_LABELS[booking.status]}</p>
                </div>
              </div>
              {canValidateSession(booking, now) ? <ValidateSessionForm bookingId={booking.id} /> : null}
            </Card>
          </li>
        ))}
      </ul>
    </section>
  );
}
