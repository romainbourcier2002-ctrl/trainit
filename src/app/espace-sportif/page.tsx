import Link from "next/link";
import { Suspense } from "react";
import { Card, LoadingCard, PageTitle } from "@/components/dashboard/shell";
import { ButtonLink } from "@/components/ui/button";
import { requireUser } from "@/lib/auth";
import { BOOKING_STATUS_LABELS, formatSessionDate } from "@/lib/format";
import { formatEuros } from "@/lib/pricing";
import { createClient } from "@/lib/supabase/server";

export default function AthleteHomePage() {
  return (
    <>
      <PageTitle>Mes réservations</PageTitle>
      <Suspense fallback={<LoadingCard />}>
        <BookingList />
      </Suspense>
    </>
  );
}

async function BookingList() {
  const user = await requireUser("athlete");
  const supabase = await createClient();
  const { data: bookings } = await supabase
    .from("bookings")
    .select("*")
    .eq("athlete_id", user.id)
    .order("starts_at", { ascending: false })
    .limit(50);

  if (!bookings?.length) {
    return (
      <Card>
        <p className="text-sm text-muted">Vous n&apos;avez pas encore réservé de séance.</p>
        <ButtonLink href="/coachs" className="mt-4">
          Trouver un coach
        </ButtonLink>
      </Card>
    );
  }

  return (
    <ul className="space-y-3">
      {bookings.map((booking) => (
        <li key={booking.id}>
          <Link href={`/espace-sportif/reservations/${booking.id}`} className="block">
            <Card>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="font-semibold first-letter:uppercase">{formatSessionDate(booking.starts_at)}</div>
                  <div className="text-sm text-muted">{BOOKING_STATUS_LABELS[booking.status]}</div>
                </div>
                <div className="font-bold">{formatEuros(booking.price_cents)}</div>
              </div>
            </Card>
          </Link>
        </li>
      ))}
    </ul>
  );
}
