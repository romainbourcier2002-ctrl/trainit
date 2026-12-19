import "server-only";
import { createAdminClient } from "@/lib/supabase/server";
import type { BookingRow, LocationType } from "@/lib/supabase/types";

/**
 * Bookings with the names around them. Profiles are private under RLS, so
 * this reads with the service role, always filtered by the signed-in user's
 * id passed in by the caller (from requireUser).
 */
export type BookingView = BookingRow & {
  coachName: string;
  coachSlug: string;
  coachCancellationHours: number;
  serviceTitle: string;
  durationMinutes: number;
  locationType: LocationType;
  athleteName: string;
  athletePhone: string | null;
  hasReview: boolean;
};

async function enrich(rows: BookingRow[]): Promise<BookingView[]> {
  if (!rows.length) return [];
  const db = createAdminClient();
  const coachIds = [...new Set(rows.map((row) => row.coach_id))];
  const athleteIds = [...new Set(rows.map((row) => row.athlete_id))];
  const serviceIds = [...new Set(rows.map((row) => row.service_id))];

  const [coaches, athletes, services, reviews] = await Promise.all([
    db.from("coaches").select("id, slug, display_name, cancellation_hours").in("id", coachIds),
    db.from("profiles").select("id, first_name, last_name, phone").in("id", athleteIds),
    db.from("services").select("id, title, duration_minutes, location_type").in("id", serviceIds),
    db.from("reviews").select("booking_id").in("booking_id", rows.map((row) => row.id)),
  ]);

  return rows.map((row) => {
    const coach = coaches.data?.find((item) => item.id === row.coach_id);
    const athlete = athletes.data?.find((item) => item.id === row.athlete_id);
    const service = services.data?.find((item) => item.id === row.service_id);
    return {
      ...row,
      coachName: coach?.display_name ?? "Votre coach",
      coachSlug: coach?.slug ?? "",
      coachCancellationHours: coach?.cancellation_hours ?? 24,
      serviceTitle: service?.title ?? "Séance",
      durationMinutes: service?.duration_minutes ?? 60,
      locationType: (service?.location_type ?? "salle") as LocationType,
      athleteName:
        [athlete?.first_name, athlete?.last_name ? `${athlete.last_name[0]}.` : null].filter(Boolean).join(" ") ||
        "Sportif",
      athletePhone: athlete?.phone ?? null,
      hasReview: Boolean(reviews.data?.some((review) => review.booking_id === row.id)),
    };
  });
}

export async function athleteBookings(athleteId: string): Promise<BookingView[]> {
  const { data } = await createAdminClient()
    .from("bookings")
    .select("*")
    .eq("athlete_id", athleteId)
    .neq("status", "pending_payment")
    .order("starts_at", { ascending: false })
    .limit(100);
  return enrich(data ?? []);
}

export async function coachBookings(coachId: string): Promise<BookingView[]> {
  const { data } = await createAdminClient()
    .from("bookings")
    .select("*")
    .eq("coach_id", coachId)
    .neq("status", "pending_payment")
    .order("starts_at", { ascending: true })
    .limit(200);
  return enrich(data ?? []);
}

/** One booking, only if `userId` is its athlete or its coach. */
export async function bookingFor(bookingId: string, userId: string): Promise<BookingView | null> {
  const { data } = await createAdminClient()
    .from("bookings")
    .select("*")
    .eq("id", bookingId)
    .or(`athlete_id.eq.${userId},coach_id.eq.${userId}`)
    .maybeSingle();
  if (!data) return null;
  const [view] = await enrich([data]);
  return view;
}

/** Paid sessions whose code was never entered 72 hours after they ended. */
export async function unvalidatedBookings(): Promise<BookingView[]> {
  const cutoff = new Date(Date.now() - 72 * 60 * 60 * 1000).toISOString();
  const { data } = await createAdminClient()
    .from("bookings")
    .select("*")
    .in("status", ["confirmed", "disputed"])
    .lt("ends_at", cutoff)
    .order("ends_at")
    .limit(200);
  return enrich(data ?? []);
}
