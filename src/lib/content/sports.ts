export const SPORTS = [
  { slug: "musculation", label: "Musculation", photo: "Séance de musculation en salle" },
  { slug: "remise-en-forme", label: "Remise en forme", photo: "Renforcement au Parc Bordelais" },
  { slug: "course-a-pied", label: "Course à pied", photo: "Course sur les quais au lever du jour" },
  { slug: "yoga", label: "Yoga", photo: "Yoga en lumière naturelle" },
  { slug: "pilates", label: "Pilates", photo: "Pilates sur tapis" },
  { slug: "boxe", label: "Boxe", photo: "Travail aux pattes d'ours" },
  { slug: "cross-training", label: "Cross-training", photo: "Circuit en extérieur" },
  { slug: "natation", label: "Natation", photo: "Bassin, entraînement technique" },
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
