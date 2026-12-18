import { CheckCircle2, ChevronRight, Circle } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { Card, LoadingCard, PageTitle } from "@/components/dashboard/shell";
import { requireUser } from "@/lib/auth";
import { canValidateSession } from "@/lib/booking/escrow";
import { coachBookings } from "@/lib/data/bookings";
import { getCoachSpace } from "@/lib/data/coach-space";
import { formatEuros } from "@/lib/pricing";
import { formatHour, formatLongDate, parisDay } from "@/lib/time/paris";
import { ValidateSessionForm } from "./seances/validate-form";

export default function CoachHomePage() {
  return (
    <Suspense fallback={<LoadingCard />}>
      <CoachHome />
    </Suspense>
  );
}

async function CoachHome() {
  const user = await requireUser("coach");
  const [space, bookings] = await Promise.all([getCoachSpace(user.id), coachBookings(user.id)]);
  const doneCount = space.steps.filter((step) => step.done).length;
  const allDone = doneCount === space.steps.length;
  const now = new Date();

  const toValidate = bookings.filter((booking) => canValidateSession(booking, now));
  const upcoming = bookings
    .filter((booking) => booking.status === "confirmed" && new Date(booking.starts_at) > now)
    .slice(0, 5);
  const month = parisDay(now).slice(0, 7);
  const monthRevenue = bookings
    .filter((booking) => booking.status === "completed" && parisDay(new Date(booking.starts_at)).startsWith(month))
    .reduce((sum, booking) => sum + booking.price_cents, 0);

  return (
    <>
      <PageTitle
        lead={
          space.isLive
            ? "Votre page est en ligne. Voici ce qui vous attend."
            : "Quelques étapes avant vos premières réservations."
        }
      >
        Bonjour {user.profile.first_name ?? ""}
      </PageTitle>

      {!space.isLive ? (
        <Card className="mb-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold">Activer votre page</h2>
              <p className="mt-1 text-sm text-body">
                {allDone
                  ? space.coach?.verification_status === "verified"
                    ? "Tout est prêt. Cochez « Rendre ma page visible » dans votre profil."
                    : "Tout est prêt. Nous vérifions vos diplômes, votre page sera publiée ensuite."
                  : `${doneCount} étape${doneCount > 1 ? "s" : ""} sur ${space.steps.length}`}
              </p>
            </div>
            <div className="h-2 w-56 overflow-hidden rounded-full bg-linen">
              <div className="h-full rounded-full bg-ink" style={{ width: `${(doneCount / space.steps.length) * 100}%` }} />
            </div>
          </div>
          <ol className="mt-6 grid gap-1">
            {space.steps.map((step) => (
              <li key={step.key}>
                <Link
                  href={step.href}
                  className={
                    step.done
                      ? "flex items-center gap-4 rounded-[10px] bg-action-soft/60 px-4 py-3.5"
                      : "flex items-center gap-4 rounded-[10px] px-4 py-3.5 transition-colors hover:bg-linen"
                  }
                >
                  {step.done ? (
                    <CheckCircle2 className="size-5 text-action-text" strokeWidth={1.75} aria-label="Fait" />
                  ) : (
                    <Circle className="size-5 text-line-strong" strokeWidth={1.5} aria-label="À faire" />
                  )}
                  <span className="min-w-0 flex-1">
                    <span className={step.done ? "block text-body" : "block font-semibold"}>{step.label}</span>
                    {!step.done ? <span className="block text-sm text-muted">{step.hint}</span> : null}
                  </span>
                  {!step.done ? <ChevronRight className="size-4 text-muted" strokeWidth={1.75} aria-hidden /> : null}
                </Link>
              </li>
            ))}
          </ol>
        </Card>
      ) : null}

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <p className="text-sm text-muted">Séances à valider</p>
          <p className="mt-1 text-[32px] font-semibold">{toValidate.length}</p>
        </Card>
        <Card>
          <p className="text-sm text-muted">Séances à venir</p>
          <p className="mt-1 text-[32px] font-semibold">{upcoming.length}</p>
        </Card>
        <Card>
          <p className="text-sm text-muted">Encaissé ce mois-ci</p>
          <p className="mt-1 text-[32px] font-semibold">{formatEuros(monthRevenue)}</p>
        </Card>
      </div>

      {toValidate.length ? (
        <section className="mt-8">
          <h2 className="mb-1 text-xl font-semibold">À faire</h2>
          <p className="mb-4 text-sm text-body">
            Demandez son code au sportif à la fin de la séance, puis saisissez-le pour être payé.
          </p>
          <ul className="grid gap-3">
            {toValidate.map((booking) => (
              <li key={booking.id}>
                <Card>
                  <p className="font-semibold first-letter:uppercase">
                    {formatLongDate(booking.starts_at)} à {formatHour(booking.starts_at)} · {booking.athleteName}
                  </p>
                  <p className="text-sm text-muted">
                    {booking.serviceTitle} · {formatEuros(booking.price_cents)}
                  </p>
                  <ValidateSessionForm bookingId={booking.id} />
                </Card>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="mt-8">
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-xl font-semibold">Prochaines séances</h2>
          <Link href="/espace-coach/agenda" className="text-sm font-medium underline underline-offset-4">
            Ouvrir l&apos;agenda
          </Link>
        </div>
        {upcoming.length ? (
          <ul className="divide-y divide-line rounded-[12px] border border-line bg-white">
            {upcoming.map((booking) => (
              <li key={booking.id} className="flex items-center justify-between gap-4 px-5 py-4">
                <div>
                  <p className="font-semibold first-letter:uppercase">
                    {formatLongDate(booking.starts_at)} à {formatHour(booking.starts_at)}
                  </p>
                  <p className="text-sm text-muted">
                    {booking.serviceTitle} · {booking.athleteName}
                    {booking.athletePhone ? ` · ${booking.athletePhone}` : ""}
                  </p>
                </div>
                <p className="font-semibold">{formatEuros(booking.price_cents)}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-body">Aucune séance réservée pour le moment.</p>
        )}
      </section>
    </>
  );
}
