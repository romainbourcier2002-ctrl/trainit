export const SPORTS = [
  { slug: "musculation", label: "Musculation" },
  { slug: "remise-en-forme", label: "Remise en forme" },
  { slug: "course-a-pied", label: "Course à pied" },
  { slug: "cross-training", label: "Cross-training" },
  { slug: "yoga", label: "Yoga" },
  { slug: "pilates", label: "Pilates" },
  { slug: "boxe", label: "Boxe" },
  { slug: "natation", label: "Natation" },
  { slug: "tennis", label: "Tennis" },
] as const;

/**
 * Sports shown as photo tiles on the home page.
 * TODO(photos): provisional pictures supplied by Romain, licence to confirm,
 * to be replaced by the photoshoot with real TrainIT coaches.
 */
export const FEATURED_SPORTS = [
  { slug: "musculation", label: "Musculation", photo: "/photos/musculation-barre.jpg", alt: "Une sportive soulève une barre en salle", position: "center 30%" },
  { slug: "cross-training", label: "Cross-training", photo: "/photos/cross-training.jpg", alt: "Séance de cross-training en salle", position: "center 60%" },
  { slug: "course-a-pied", label: "Course à pied", photo: "/photos/course-ville.jpg", alt: "Un coureur en pleine foulée en ville", position: "center 55%" },
  { slug: "remise-en-forme", label: "Remise en forme", photo: "/photos/remise-en-forme.jpg", alt: "Exercice de renforcement au mur", position: "center 45%" },
] as const;

export const AREAS = [
  "Chartrons",
  "Saint-Pierre",
  "Bastide",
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
