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
 * Specialities of the home carousel, with the photo, the alt text and the
 * sentence shown beside it.
 * TODO(photos): free Unsplash pictures, to be replaced by the photoshoot with
 * real TrainIT coaches.
 */
export const FEATURED_SPORTS = [
  {
    slug: "renforcement",
    label: "Renforcement",
    photo: "/photos/musculation-barre.jpg",
    alt: "Une sportive soulève une barre",
    position: "center 30%",
    text: "Gagner en force, en posture et en énergie au quotidien, avec un programme adapté à votre niveau et suivi séance après séance.",
    link: "Voir les coachs de renforcement",
  },
  {
    slug: "remise-en-forme",
    label: "Remise en forme",
    photo: "/photos/remise-en-forme.jpg",
    alt: "Une sportive s'entraîne contre un mur d'escalade",
    position: "center 45%",
    text: "Reprendre une activité en douceur, retrouver du souffle et de la mobilité, à votre rythme et sans pression.",
    link: "Voir les coachs de remise en forme",
  },
  {
    slug: "course-a-pied",
    label: "Running",
    photo: "/photos/running-quais.jpg",
    alt: "Une coureuse sur les quais",
    position: "center 50%",
    text: "Préparer un 10 km ou un semi, améliorer votre foulée et progresser sans vous blesser, sur les quais ou au parc.",
    link: "Voir les coachs de running",
  },
  {
    slug: "yoga",
    label: "Yoga",
    photo: "/photos/yoga-tapis.jpg",
    alt: "Une séance de yoga sur tapis",
    position: "center 50%",
    text: "Souplesse, respiration et récupération, en cours particulier chez vous, en studio ou en visio.",
    link: "Voir les profs de yoga",
  },
  {
    slug: "boxe",
    label: "Boxe",
    photo: "/photos/boxe-gants.jpg",
    alt: "Des gants de boxe",
    position: "60% center",
    text: "Cardio, coordination et confiance en soi, de l'initiation au travail technique avec un coach diplômé.",
    link: "Voir les coachs de boxe",
  },
  {
    slug: "petit-groupe",
    label: "Petit groupe",
    photo: "/photos/petit-groupe.jpg",
    alt: "Un petit groupe s'entraîne avec un coach",
    position: "center 40%",
    text: "Entre amis ou entre collègues, partagez une séance encadrée et le prix d'un coach.",
    link: "Voir les séances en petit groupe",
  },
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
