import { KeyRound } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Card, LoadingCard, PageTitle } from "@/components/dashboard/shell";
import { requireUser } from "@/lib/auth";
import { BOOKING_STATUS_LABELS, formatSessionDate } from "@/lib/format";
import { formatEuros } from "@/lib/pricing";
import { createClient } from "@/lib/supabase/server";

export default function BookingPage({ params }: PageProps<"/espace-sportif/reservations/[id]">) {
  return (
    <>
      <PageTitle>Ma réservation</PageTitle>
      <Suspense fallback={<LoadingCard />}>
        <BookingDetail params={params} />
      </Suspense>
    </>
  );
}

async function BookingDetail({
  params,
}: Pick<PageProps<"/espace-sportif/reservations/[id]">, "params">) {
  const { id } = await params;
  const user = await requireUser("athlete");
  const supabase = await createClient();
  const { data: booking } = await supabase
    .from("bookings")
    .select("*")
    .eq("id", id)
    .eq("athlete_id", user.id)
    .maybeSingle();
  if (!booking) notFound();

  const { data: pin } =
    booking.status === "confirmed"
      ? await supabase.from("booking_pins").select("pin").eq("booking_id", booking.id).maybeSingle()
      : { data: null };

  return (
    <div className="space-y-4">
      <Card>
        <div className="font-semibold first-letter:uppercase">{formatSessionDate(booking.starts_at)}</div>
        <div className="mt-1 text-sm text-muted">
          {BOOKING_STATUS_LABELS[booking.status]} · {formatEuros(booking.price_cents)}
        </div>
      </Card>
      {pin ? (
        <Card>
          <div className="flex items-center gap-3">
            <KeyRound className="size-6 text-brand-600" aria-hidden />
            <div>
              <div className="text-sm font-semibold">Votre code de séance</div>
              <div className="font-mono text-3xl tracking-[0.3em] text-brand-700">
                {pin.pin.slice(0, 3)} {pin.pin.slice(3)}
              </div>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted">
            Donnez ce code à votre coach à la fin de la séance, pas avant. C&apos;est lui qui déclenche
            son paiement.
          </p>
        </Card>
      ) : null}
    </div>
  );
}
