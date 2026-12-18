import { getCurrentUser } from "@/lib/auth";
import { sessionIcs } from "@/lib/booking/ics";
import { bookingFor } from "@/lib/data/bookings";

/** Downloads the session as an .ics file (athlete or coach of the booking). */
export async function GET(_: Request, { params }: RouteContext<"/api/reservations/[id]/agenda">) {
  const { id } = await params;
  const user = await getCurrentUser();
  if (!user) return new Response("Non connecté", { status: 401 });
  const booking = await bookingFor(id, user.id);
  if (!booking) return new Response("Introuvable", { status: 404 });

  const forCoach = booking.coach_id === user.id;
  const body = sessionIcs({
    id: booking.id,
    title: forCoach ? `${booking.serviceTitle} · ${booking.athleteName}` : `${booking.serviceTitle} avec ${booking.coachName}`,
    description: forCoach
      ? "Séance TrainIT. Demandez le code au sportif à la fin de la séance."
      : "Séance TrainIT. Donnez votre code au coach à la fin de la séance, pas avant.",
    startsAt: booking.starts_at,
    endsAt: booking.ends_at,
  });
  return new Response(body, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="seance-trainit.ics"`,
    },
  });
}
