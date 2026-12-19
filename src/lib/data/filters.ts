import { addDays, parisDay, weekdayIndex } from "@/lib/time/paris";
import type { CoachSummary, SearchFilters } from "./types";

const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

/** Slots that fall in the "when" window, in Paris days. */
export function slotsInWindow(coach: CoachSummary, when: SearchFilters["when"], now: Date) {
  if (!when) return coach.slots;
  const today = parisDay(now);
  return coach.slots.filter((slot) => {
    const day = parisDay(new Date(slot.startsAt));
    if (when === "aujourdhui") return day === today;
    if (when === "semaine") return day <= addDays(today, 6);
    return weekdayIndex(day) >= 5 && day <= addDays(today, 7);
  });
}

/** Same filtering and sorting for Supabase and demo data. */
export function applyFilters(coaches: CoachSummary[], filters: SearchFilters, now: Date): CoachSummary[] {
  const place = filters.place ? normalize(filters.place) : "";
  const filtered = coaches.filter((coach) => {
    if (filters.sport && !coach.sports.includes(filters.sport)) return false;
    if (place && place !== "bordeaux") {
      const haystack = normalize(`${coach.neighborhood ?? ""} ${coach.city}`);
      if (!haystack.includes(place)) return false;
    }
    if (filters.format === "presentiel") {
      if (!coach.locationTypes.some((type) => type !== "visio")) return false;
    } else if (filters.format && !coach.locationTypes.includes(filters.format)) {
      return false;
    }
    if (filters.budget && (coach.startingPriceCents ?? Infinity) > filters.budget * 100) return false;
    if (filters.when && slotsInWindow(coach, filters.when, now).length === 0) return false;
    return true;
  });

  const soonest = (coach: CoachSummary) =>
    coach.slots[0] ? Date.parse(coach.slots[0].startsAt) : Number.POSITIVE_INFINITY;

  return [...filtered].sort((a, b) => {
    if (filters.sort === "note") return (b.rating ?? 0) - (a.rating ?? 0);
    if (filters.sort === "prix") {
      return (a.startingPriceCents ?? Infinity) - (b.startingPriceCents ?? Infinity);
    }
    return soonest(a) - soonest(b);
  });
}

export function parseFilters(params: Record<string, string | string[] | undefined>): SearchFilters {
  const one = (key: string) => {
    const value = params[key];
    return (Array.isArray(value) ? value[0] : value)?.trim() || undefined;
  };
  const pick = <T extends string>(key: string, allowed: readonly T[]) => {
    const value = one(key);
    return allowed.includes(value as T) ? (value as T) : undefined;
  };
  const budget = Number(one("budget"));
  return {
    sport: one("sport"),
    place: one("lieu"),
    format: pick("format", ["presentiel", "domicile", "salle", "exterieur", "visio"] as const),
    when: pick("quand", ["aujourdhui", "semaine", "weekend"] as const),
    budget: Number.isFinite(budget) && budget > 0 ? budget : undefined,
    sort: pick("tri", ["disponibilite", "note", "prix"] as const),
  };
}
