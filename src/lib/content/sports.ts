export const SPORTS = [
  { slug: "renforcement", label: "Renforcement" },
  { slug: "musculation", label: "Musculation" },
  { slug: "remise-en-forme", label: "Remise en forme" },
  { slug: "course-a-pied", label: "Course à pied" },
  { slug: "cross-training", label: "Cross-training" },
  { slug: "yoga", label: "Yoga" },
  { slug: "pilates", label: "Pilates" },
  { slug: "boxe", label: "Boxe" },
  { slug: "natation", label: "Natation" },
  { slug: "tennis", label: "Tennis" },
  { slug: "petit-groupe", label: "Petit groupe" },
] as const;

/**
 * Specialities shown as photo tiles on the home page.
 * TODO(photos): free Unsplash pictures, to be replaced by the photoshoot with
 * real TrainIT coaches.
 */
export const FEATURED_SPORTS = [
  { slug: "renforcement", label: "Renforcement", photo: "/photos/musculation-barre.jpg", position: "center 30%" },
  { slug: "remise-en-forme", label: "Remise en forme", photo: "/photos/remise-en-forme.jpg", position: "center 45%" },
  { slug: "course-a-pied", label: "Running", photo: "/photos/running-quais.jpg", position: "center 50%" },
  { slug: "yoga", label: "Yoga", photo: "/photos/yoga-tapis.jpg", position: "center 50%" },
  { slug: "boxe", label: "Boxe", photo: "/photos/boxe-gants.jpg", position: "60% center" },
  { slug: "petit-groupe", label: "Petit groupe", photo: "/photos/petit-groupe.jpg", position: "center 40%" },
] as const;

export const AREAS = [
  "Chartrons",
  "Saint-Pierre",
  "Bastide",
  "Saint-Seurin",
  "Caudéran",
  "Saint-Michel",
  "Bacalan",
  "Nansouty",
  "Mérignac",
  "Talence",
  "Pessac",
  "Bègles",
  "Le Bouscat",
] as const;

export function sportLabel(slug: string): string {
  return SPORTS.find((sport) => sport.slug === slug)?.label ?? slug;
}

const fold = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

/** Matches a typed sport ("course", "Course à pied", "course-a-pied") to its slug. */
export function findSport(input: string | undefined): string | undefined {
  if (!input) return undefined;
  const typed = fold(input);
  if (!typed) return undefined;
  const exact = SPORTS.find((sport) => sport.slug === typed || fold(sport.label) === typed);
  if (exact) return exact.slug;
  return SPORTS.find((sport) => fold(sport.label).startsWith(typed))?.slug;
}

/** Places offered by the "Où ?" autocomplete. */
export const PLACES = ["Bordeaux", ...AREAS] as const;
