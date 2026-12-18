import "server-only";
import { createClient } from "@supabase/supabase-js";
import { isSupabaseConfigured, supabasePublicEnv } from "@/lib/env";
import type { CoachRow, Database, ServiceRow } from "@/lib/supabase/types";

export type PublicCoach = Pick<
  CoachRow,
  "id" | "slug" | "headline" | "bio" | "city" | "postal_code" | "sports"
> & {
  first_name: string | null;
  starting_price_cents: number | null;
};

/** Anonymous client: public reads only, no cookies, RLS applies. */
function publicClient() {
  const env = supabasePublicEnv();
  return createClient<Database>(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    { auth: { persistSession: false } },
  );
}

export async function searchCoaches(filters: {
  sport?: string;
  place?: string;
}): Promise<PublicCoach[]> {
  if (!isSupabaseConfigured()) return [];

  const db = publicClient();
  let query = db
    .from("coaches")
    .select("id, slug, headline, bio, city, postal_code, sports")
    .eq("verification_status", "verified")
    .eq("is_published", true)
    .limit(50);

  if (filters.sport) query = query.contains("sports", [filters.sport]);
  if (filters.place && /^\d{5}$/.test(filters.place)) {
    query = query.eq("postal_code", filters.place);
  }

  const { data: coaches, error } = await query;
  if (error || !coaches?.length) return [];

  const ids = coaches.map((coach) => coach.id);
  // TODO(profiles): expose first names through a public view instead of
  // reading profiles (profiles are private under RLS).
  const { data: services } = await db
    .from("services")
    .select("coach_id, price_cents")
    .in("coach_id", ids)
    .eq("is_active", true);

  return coaches.map((coach) => {
    const prices = (services ?? [])
      .filter((service) => service.coach_id === coach.id)
      .map((service) => service.price_cents);
    return {
      ...coach,
      first_name: null,
      starting_price_cents: prices.length ? Math.min(...prices) : null,
    };
  });
}

export async function getCoachBySlug(
  slug: string,
): Promise<{ coach: PublicCoach; services: ServiceRow[] } | null> {
  if (!isSupabaseConfigured()) return null;

  const db = publicClient();
  const { data: coach } = await db
    .from("coaches")
    .select("id, slug, headline, bio, city, postal_code, sports")
    .eq("slug", slug)
    .eq("verification_status", "verified")
    .eq("is_published", true)
    .maybeSingle();
  if (!coach) return null;

  const { data: services } = await db
    .from("services")
    .select("*")
    .eq("coach_id", coach.id)
    .eq("is_active", true)
    .order("price_cents");

  const list = services ?? [];
  return {
    coach: {
      ...coach,
      first_name: null,
      starting_price_cents: list[0]?.price_cents ?? null,
    },
    services: list,
  };
}
