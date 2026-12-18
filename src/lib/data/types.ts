import type { LocationType } from "@/lib/supabase/types";

/** What the public pages know about a coach. Shared by real and demo data. */

export type Slot = { id: string; startsAt: string; endsAt: string };

export type Service = {
  id: string;
  title: string;
  description: string | null;
  sport: string;
  durationMinutes: number;
  priceCents: number;
  locationType: LocationType;
};

export type CoachSummary = {
  id: string;
  slug: string;
  name: string;
  headline: string | null;
  mainSport: string | null;
  sports: string[];
  neighborhood: string | null;
  city: string;
  photoUrl: string | null;
  photoPosition?: string;
  rating: number | null;
  reviewCount: number;
  startingPriceCents: number | null;
  locationTypes: LocationType[];
  /** Free slots in the next 14 days, soonest first. */
  slots: Slot[];
};

export type Review = {
  id: string;
  authorName: string;
  rating: number;
  comment: string | null;
  createdAt: string;
};

export type RatingDetails = {
  pedagogy: number;
  punctuality: number;
  listening: number;
  results: number;
};

export type CoachProfile = CoachSummary & {
  bio: string | null;
  yearsExperience: number | null;
  cancellationHours: number;
  services: Service[];
  diplomas: { title: string; issuer: string | null; year: number | null }[];
  reviews: Review[];
  ratingDetails: RatingDetails | null;
};

export type SearchFilters = {
  sport?: string;
  place?: string;
  format?: "presentiel" | "visio";
  when?: "aujourdhui" | "semaine" | "weekend";
  budget?: number; // max starting price, euros
  sort?: "disponibilite" | "note" | "prix";
};

export const LOCATION_LABELS: Record<LocationType, string> = {
  salle: "En salle",
  domicile: "À domicile",
  exterieur: "En extérieur",
  visio: "En visio",
};
