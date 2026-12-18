import { Suspense } from "react";
import { Card, LoadingCard, PageTitle } from "@/components/dashboard/shell";
import { Button } from "@/components/ui/button";
import { inputClass } from "@/components/ui/field";
import { decideBooking } from "@/lib/actions/admin";
import { requireUser } from "@/lib/auth";
import { unvalidatedBookings } from "@/lib/data/bookings";
import { BOOKING_STATUS_LABELS } from "@/lib/format";
import { formatEuros } from "@/lib/pricing";
import { formatHour, formatLongDate } from "@/lib/time/paris";

export default function UnvalidatedPage() {
  return (
    <>
      <PageTitle lead="Séances payées dont aucun code n'a été saisi 72 h après la fin. Contactez les deux parties, puis tranchez.">
        Séances sans code
      </PageTitle>
      <Suspense fallback={<LoadingCard />}>
        <List />
      </Suspense>
    </>
  );
}

async function List() {
  await requireUser("admin");
  const bookings = await unvalidatedBookings();
  if (!bookings.length) return <Card><p className="text-body">Rien à trancher.</p></Card>;
  return (
    <ul className="grid gap-3">
      {bookings.map((booking) => (
        <li key={booking.id}>
          <Card>
            <p className="font-semibold first-letter:uppercase">
              {formatLongDate(booking.starts_at)} à {formatHour(booking.starts_at)} · {formatEuros(booking.price_cents)}
            </p>
            <p className="text-sm text-muted">
              {booking.serviceTitle} · coach {booking.coachName} · sportif {booking.athleteName}
              {booking.athletePhone ? ` (${booking.athletePhone})` : ""} · {BOOKING_STATUS_LABELS[booking.status]}
            </p>
            <form action={decideBooking} className="mt-4 flex flex-wrap items-center gap-2">
              <input type="hidden" name="booking_id" value={booking.id} />
              <input name="note" placeholder="Note interne" className={`${inputClass} h-10 max-w-sm`} />
              <Button type="submit" name="decision" value="pay" size="sm">
                Payer le coach
              </Button>
              <Button type="submit" name="decision" value="refund" variant="outline" size="sm">
                Rembourser le sportif
              </Button>
            </form>
          </Card>
        </li>
      ))}
    </ul>
  );
}
