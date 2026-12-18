/** "Chartrons, Bordeaux", or just "Talence" when the area is the town. */
export function placeLabel(coach: { neighborhood: string | null; city: string }): string {
  if (!coach.neighborhood || coach.neighborhood === coach.city) return coach.city;
  return `${coach.neighborhood}, ${coach.city}`;
}
