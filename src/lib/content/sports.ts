export const SPORTS = [
  { slug: "musculation", label: "Musculation" },
  { slug: "remise-en-forme", label: "Remise en forme" },
  { slug: "course-a-pied", label: "Course à pied" },
  { slug: "yoga", label: "Yoga" },
  { slug: "pilates", label: "Pilates" },
  { slug: "boxe", label: "Boxe" },
  { slug: "cross-training", label: "Cross-training" },
  { slug: "natation", label: "Natation" },
] as const;

export function sportLabel(slug: string): string {
  return SPORTS.find((sport) => sport.slug === slug)?.label ?? slug;
}
