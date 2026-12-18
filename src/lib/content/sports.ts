export const SPORTS = [
  { slug: "musculation", label: "Musculation", emoji: "🏋️" },
  { slug: "remise-en-forme", label: "Remise en forme", emoji: "⚡" },
  { slug: "course-a-pied", label: "Course à pied", emoji: "🏃" },
  { slug: "yoga", label: "Yoga", emoji: "🧘" },
  { slug: "pilates", label: "Pilates", emoji: "🤸" },
  { slug: "boxe", label: "Boxe", emoji: "🥊" },
  { slug: "cross-training", label: "Cross-training", emoji: "🔥" },
  { slug: "natation", label: "Natation", emoji: "🏊" },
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
