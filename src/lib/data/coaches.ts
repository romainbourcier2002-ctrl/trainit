import "server-only";
import { createClient } from "@supabase/supabase-js";
import { connection } from "next/server";
import { isSupabaseConfigured, supabasePublicEnv } from "@/lib/env";
import type { CoachRow, Database, LocationType } from "@/lib/supabase/types";
import { demoCoaches } from "./demo";
import { applyFilters } from "./filters";
import type { CoachProfile, CoachSummary, SearchFilters, Slot } from "./types";

export type { CoachProfile, CoachSummary, SearchFilters, Slot } from "./types";

/** True when the pages show the fictional example coaches. */
export function isDemoMode(): boolean {
  return !isSupabaseConfigured();
}

/** Anonymous client: public reads only, no cookies, RLS applies. */
function publicClient() {
  const env = supabasePublicEnv();
  return createClient<Database>(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, {
    auth: { persistSession: false },
  });
}

function photoUrl(path: string | null): string | null {
  if (!path) return null;
  return `${supabasePublicEnv().NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/coach-photos/${path}`;
}

const COACH_FIELDS =
  "id, slug, display_name, headline, bio, city, neighborhood, main_sport, sports, photo_path, years_experience, cancellation_hours";

type CoachFields = Pick<
  CoachRow,
  | "id"
  | "slug"
  | "display_name"
  | "headline"
  | "bio"
  | "city"
  | "neighborhood"
  | "main_sport"
  | "sports"
  | "photo_path"
  | "years_experience"
  | "cancellation_hours"
>;

const SLOT_WINDOW_DAYS = 14;

async function loadSummaries(coaches: CoachFields[], now: Date): Promise<CoachSummary[]> {
  if (!coaches.length) return [];
  const db = publicClient();
  const ids = coaches.map((coach) => coach.id);
  const until = new Date(now.getTime() + SLOT_WINDOW_DAYS * 24 * 60 * 60 * 1000);

  const [services, stats, slots] = await Promise.all([
    db.from("services").select("coach_id, price_cents, location_type").in("coach_id", ids).eq("is_active", true),
    db.from("coach_review_stats").select("coach_id, rating, review_count").in("coach_id", ids),
    db
      .from("availability_slots")
      .select("id, coach_id, starts_at, ends_at")
      .in("coach_id", ids)
      .eq("is_booked", false)
      .gte("starts_at", now.toISOString())
      .lt("starts_at", until.toISOString())
      .order("starts_at")
      .limit(2000),
  ]);

  return coaches.map((coach) => {
    const own = (services.data ?? []).filter((service) => service.coach_id === coach.id);
    const stat = (stats.data ?? []).find((row) => row.coach_id === coach.id);
    return {
      id: coach.id,
      slug: coach.slug,
      name: coach.display_name ?? "Coach TrainIT",
      headline: coach.headline,
      mainSport: coach.main_sport ?? coach.sports[0] ?? null,
      sports: coach.sports,
      neighborhood: coach.neighborhood,
      city: coach.city,
      photoUrl: photoUrl(coach.photo_path),
      rating: stat ? Number(stat.rating) : null,
      reviewCount: stat?.review_count ?? 0,
      startingPriceCents: own.length ? Math.min(...own.map((service) => service.price_cents)) : null,
      locationTypes: [...new Set(own.map((service) => service.location_type as LocationType))],
      slots: (slots.data ?? [])
        .filter((slot) => slot.coach_id === coach.id)
        .map((slot): Slot => ({ id: slot.id, startsAt: slot.starts_at, endsAt: slot.ends_at })),
    };
  });
}

/** Coaches matching the search, with their next free slots. */
export async function searchCoaches(filters: SearchFilters): Promise<CoachSummary[]> {
  await connection();
  const now = new Date();
  if (isDemoMode()) return applyFilters(demoCoaches(now), filters, now);

  let query = publicClient()
    .from("coaches")
    .select(COACH_FIELDS)
    .eq("verification_status", "verified")
    .eq("is_published", true)
    .limit(100);
  if (filters.sport) query = query.contains("sports", [filters.sport]);

  const { data, error } = await query;
  if (error || !data) return [];
  return applyFilters(await loadSummaries(data, now), filters, now);
}

/** A few coaches with free slots soon, for the home page. */
export async function featuredCoaches(limit = 4): Promise<CoachSummary[]> {
  if (isDemoMode()) {
    // Example profiles keep their order, so the home page matches the mockups.
    await connection();
    return demoCoaches(new Date()).filter((coach) => coach.slots.length > 0).slice(0, limit);
  }
  const coaches = await searchCoaches({ sort: "disponibilite" });
  return coaches.filter((coach) => coach.slots.length > 0).slice(0, limit);
}

/** Full public profile: services, verified diplomas, reviews and slots. */
export async function getCoachProfile(slug: string): Promise<CoachProfile | null> {
  await connection();
  const now = new Date();
  if (isDemoMode()) return demoCoaches(now).find((coach) => coach.slug === slug) ?? null;

  const db = publicClient();
  const { data: coach } = await db
    .from("coaches")
    .select(COACH_FIELDS)
    .eq("slug", slug)
    .eq("verification_status", "verified")
    .eq("is_published", true)
    .maybeSingle();
  if (!coach) return null;

  const [[summary], services, packs, diplomas, reviews, stats] = await Promise.all([
    loadSummaries([coach], now),
    db.from("services").select("*").eq("coach_id", coach.id).eq("is_active", true).order("price_cents"),
    db.from("packs").select("*").eq("coach_id", coach.id).eq("is_active", true).order("price_cents"),
    db.rpc("public_diplomas", { p_coach_id: coach.id }),
    db
      .from("reviews")
      .select("*")
      .eq("coach_id", coach.id)
      .order("created_at", { ascending: false })
      .limit(20),
    db.from("coach_review_stats").select("*").eq("coach_id", coach.id).maybeSingle(),
  ]);

  return {
    ...summary,
    bio: coach.bio,
    yearsExperience: coach.years_experience,
    cancellationHours: coach.cancellation_hours,
    services: (services.data ?? []).map((service) => ({
      id: service.id,
      title: service.title,
      description: service.description,
      sport: service.sport,
      durationMinutes: service.duration_minutes,
      priceCents: service.price_cents,
      locationType: service.location_type,
    })),
    packs: (packs.data ?? []).map((pack) => ({
      id: pack.id,
      serviceId: pack.service_id,
      title: pack.title,
      sessionCount: pack.session_count,
      priceCents: pack.price_cents,
      validityMonths: pack.validity_months,
    })),
    diplomas: diplomas.data ?? [],
    reviews: (reviews.data ?? []).map((review) => ({
      id: review.id,
      authorName: review.author_name,
      rating:
        (review.rating_pedagogy + review.rating_punctuality + review.rating_listening + review.rating_results) / 4,
      comment: review.comment,
      createdAt: review.created_at,
      serviceTitle: review.service_title,
    })),
    ratingDetails: stats.data
      ? {
          pedagogy: Number(stats.data.rating_pedagogy),
          punctuality: Number(stats.data.rating_punctuality),
          listening: Number(stats.data.rating_listening),
          results: Number(stats.data.rating_results),
        }
      : null,
  };
}
