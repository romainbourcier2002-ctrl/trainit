import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { Card, LoadingCard, PageTitle } from "@/components/dashboard/shell";
import { ButtonLink } from "@/components/ui/button";
import { requireUser } from "@/lib/auth";
import { athleteBookings, type BookingView } from "@/lib/data/bookings";
import { LOCATION_LABELS } from "@/lib/data/types";
import { BOOKING_STATUS_LABELS } from "@/lib/format";
import { formatEuros } from "@/lib/pricing";
import { formatHour, formatLongDate } from "@/lib/time/paris";

export default function AthleteHomePage() {
  return (
    <>
      <PageTitle lead="Vos séances à venir et passées, vos codes et vos avis.">Mes séances</PageTitle>
      <Suspense fallback={<LoadingCard />}>
        <Sessions />
      </Suspense>
    </>
  );
}

async function Sessions() {
  const user = await requireUser("athlete");
  const bookings = await athleteBookings(user.id);
  const now = new Date().getTime();
  const upcoming = bookings
    .filter((booking) => booking.status === "confirmed" && Date.parse(booking.ends_at) > now)
    .reverse();
  const past = bookings.filter((booking) => !upcoming.includes(booking));

  if (!bookings.length) {
    return (
      <Card className="py-12 text-center">
        <p className="text-lg font-semibold">Vous n&apos;avez pas encore réservé de séance.</p>
        <p className="mt-2 text-body">Trouvez un coach diplômé près de chez vous et réservez en quelques clics.</p>
        <ButtonLink href="/coachs" className="mt-6">
          Trouver un coach
        </ButtonLink>
      </Card>
    );
  }

  return (
    <div className="grid gap-10">
      <section>
        <h2 className="mb-4 text-xl font-semibold">À venir</h2>
        {upcoming.length ? (
          <ul className="grid gap-3">
            {upcoming.map((booking) => (
              <BookingLine key={booking.id} booking={booking} />
            ))}
          </ul>
        ) : (
          <p className="text-body">
            Aucune séance prévue.{" "}
            <Link href="/coachs" className="font-semibold text-action-text underline underline-offset-4">
              Réserver une séance
            </Link>
          </p>
        )}
      </section>
      {past.length ? (
        <section>
          <h2 className="mb-4 text-xl font-semibold">Passées</h2>
          <ul className="grid gap-3">
            {past.map((booking) => (
              <BookingLine key={booking.id} booking={booking} />
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}

function BookingLine({ booking }: { booking: BookingView }) {
  const toReview = booking.status === "completed" && !booking.hasReview;
  return (
    <li>
      <Link
        href={`/espace-sportif/reservations/${booking.id}`}
        className="flex items-center gap-6 rounded-[12px] border border-line bg-white p-5 transition-colors hover:border-line-strong"
      >
        <div className="min-w-0 flex-1">
          <p className="font-semibold first-letter:uppercase">
            {formatLongDate(booking.starts_at)} à {formatHour(booking.starts_at)}
          </p>
          <p className="mt-1 text-sm text-body">
            {booking.serviceTitle} avec {booking.coachName} · {LOCATION_LABELS[booking.locationType]}
          </p>
        </div>
        <span className="text-sm text-muted">
          {toReview ? (
            <span className="font-semibold text-action-text">Donner mon avis</span>
          ) : (
            BOOKING_STATUS_LABELS[booking.status]
          )}
        </span>
        <span className="font-semibold">{formatEuros(booking.price_cents)}</span>
        <ChevronRight className="size-4 text-muted" strokeWidth={1.75} aria-hidden />
      </Link>
    </li>
  );
}
