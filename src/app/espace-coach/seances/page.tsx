import { Suspense } from "react";
import { Card, LoadingCard, PageTitle } from "@/components/dashboard/shell";
import { requireUser } from "@/lib/auth";
import { BOOKING_STATUS_LABELS, formatSessionDate } from "@/lib/format";
import { formatEuros } from "@/lib/pricing";
import { createClient } from "@/lib/supabase/server";
import { ValidateSessionForm } from "./validate-form";

export default function CoachSessionsPage() {
  return (
    <>
      <PageTitle lead="En fin de séance, saisissez le code que vous donne votre client pour être payé.">
        Mes séances
      </PageTitle>
      <Suspense fallback={<LoadingCard />}>
        <SessionList />
      </Suspense>
    </>
  );
}

async function SessionList() {
  const user = await requireUser("coach");
  const supabase = await createClient();
  const { data: bookings } = await supabase
    .from("bookings")
    .select("*")
    .eq("coach_id", user.id)
    .neq("status", "pending_payment")
    .order("starts_at", { ascending: false })
    .limit(50);

  if (!bookings?.length) {
    return (
      <Card>
        <p className="text-sm text-muted">Aucune séance pour le moment.</p>
      </Card>
    );
  }

  return (
    <ul className="space-y-3">
      {bookings.map((booking) => (
        <li key={booking.id}>
          <Card>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="font-semibold first-letter:uppercase">{formatSessionDate(booking.starts_at)}</div>
                <div className="text-sm text-muted">{BOOKING_STATUS_LABELS[booking.status]}</div>
              </div>
              <div className="font-bold">{formatEuros(booking.price_cents)}</div>
            </div>
            {booking.status === "confirmed" ? <ValidateSessionForm bookingId={booking.id} /> : null}
          </Card>
        </li>
      ))}
    </ul>
  );
}
