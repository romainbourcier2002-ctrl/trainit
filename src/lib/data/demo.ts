import { addDays, parisDay, parisTime } from "@/lib/time/paris";
import type { CoachProfile, Pack, Service, Slot } from "./types";

/**
 * Example coaches shown ONLY while Supabase is not configured (local preview,
 * design review). Pages display a notice saying these profiles are fictional.
 * They disappear as soon as the real database is connected.
 */

type DemoSeed = Omit<CoachProfile, "slots" | "startingPriceCents" | "locationTypes" | "packs"> & {
  packs?: Pack[];
  hours: number[];
  dayOff: number; // 0 = Monday … 6 = Sunday
};

const service = (
  id: string,
  title: string,
  sport: string,
  durationMinutes: number,
  euros: number,
  locationType: Service["locationType"],
  description: string,
): Service => ({ id, title, sport, durationMinutes, priceCents: euros * 100, locationType, description });

const BPJEPS = { title: "BPJEPS Activités de la forme", issuer: "Ministère des Sports", year: 2017 };
const STAPS = { title: "Licence STAPS Entraînement sportif", issuer: "Université de Bordeaux", year: 2016 };

/** Hours are Paris times: 8.5 means 8:30. */
const SEEDS: DemoSeed[] = [
  {
    id: "demo-julie",
    slug: "julie-martin",
    name: "Julie Martin",
    headline: "Coach renforcement et remise en forme",
    mainSport: "renforcement",
    sports: ["renforcement", "remise-en-forme"],
    neighborhood: "Chartrons",
    city: "Bordeaux",
    photoUrl: "/photos/coach-salle-sourire.jpg",
    photoPosition: "center 25%",
    rating: 4.9,
    reviewCount: 32,
    insured: true,
    bio: "Diplômée du BPJEPS Activités de la forme, j'accompagne depuis 8 ans des débutants, des seniors et des jeunes mamans. Mes séances mêlent renforcement, mobilité et cardio, avec un programme ajusté à chaque bilan.",
    yearsExperience: 8,
    cancellationHours: 24,
    services: [
      service("demo-julie-1", "Séance découverte", "renforcement", 45, 35, "salle", "Bilan, objectifs et premiers exercices"),
      service("demo-julie-2", "Séance de renforcement", "renforcement", 60, 55, "domicile", "À domicile ou en salle, matériel fourni"),
      service("demo-julie-3", "Séance en visio", "remise-en-forme", 45, 40, "visio", "Sur Google Meet ou Zoom"),
    ],
    diplomas: [BPJEPS, { title: "Certification Pilates matwork", issuer: "Polestar Pilates", year: 2021 }],
    reviews: [
      { id: "r1", authorName: "Camille", rating: 5, serviceTitle: "Séance de renforcement", comment: "Julie a adapté chaque exercice à mon dos. En trois mois, je n'ai plus de douleurs et j'ai repris la course.", createdAt: "2026-11-18" },
      { id: "r2", authorName: "Hugo", rating: 5, serviceTitle: "Pack 10 séances de 1 h", comment: "Ponctuelle, motivante et très claire dans ses explications. Le pack vaut vraiment le coup.", createdAt: "2026-10-27" },
      { id: "r3", authorName: "Sophie", rating: 4.5, serviceTitle: "Séance en visio", comment: "Programme clair, je progresse chaque semaine.", createdAt: "2026-10-04" },
      { id: "r4", authorName: "Marc", rating: 5, serviceTitle: "Séance découverte", comment: "Un vrai bilan au départ, avec des objectifs simples à suivre.", createdAt: "2026-09-21" },
      { id: "r5", authorName: "Élodie", rating: 5, serviceTitle: "Séance de renforcement", comment: "Je reprenais après ma grossesse, Julie a été très à l'écoute.", createdAt: "2026-09-02" },
      { id: "r6", authorName: "Paul", rating: 4.5, serviceTitle: "Séance de renforcement", comment: "Séances variées, jamais deux fois la même.", createdAt: "2026-08-14" },
    ],
    packs: [
      { id: "demo-julie-pack-10", serviceId: "demo-julie-2", title: "Pack 10 séances de 1 h", sessionCount: 10, priceCents: 50000, validityMonths: 4 },
    ],
    replies: { r1: "Merci Camille, ravie de vous voir progresser à chaque séance." },
    ratingDetails: { pedagogy: 4.9, punctuality: 5, listening: 4.8, results: 4.7 },
    gallery: [
      { src: "/photos/squat-salle.jpg", position: "center 35%" },
      { src: "/photos/musculation-barre.jpg", position: "center 30%" },
      { src: "/photos/remise-en-forme.jpg", position: "center 45%" },
      { src: "/photos/coach-lea-salle.jpg", position: "center 30%" },
      { src: "/photos/cross-training.jpg", position: "center 55%" },
      { src: "/photos/cours-collectif.jpg", position: "center 40%" },
      { src: "/photos/coach-programme.jpg", position: "center 40%" },
    ],
    languages: ["Français", "anglais"],
    audiences: ["Débutants", "Seniors", "Post-partum", "Perte de poids"],
    places: [
      { type: "domicile", detail: "jusqu'à 5 km autour des Chartrons" },
      { type: "salle", detail: "Fitness Park Bordeaux Lac" },
      { type: "exterieur", detail: "Parc Bordelais" },
      { type: "visio", detail: "Google Meet ou Zoom" },
    ],
    hours: [7, 8.5, 12.5, 18, 19],
    dayOff: 6,
  },
  {
    id: "demo-karim",
    slug: "karim-benali",
    name: "Karim Benali",
    headline: "Boxe anglaise et préparation physique",
    mainSport: "boxe",
    sports: ["boxe", "renforcement"],
    neighborhood: "Bastide",
    city: "Bordeaux",
    photoUrl: "/photos/coach-karim.jpg",
    photoPosition: "center 30%",
    rating: 4.8,
    reviewCount: 21,
    insured: true,
    bio: "Ancien boxeur amateur, je transmets la technique et le cardio de la boxe anglaise, sans contact pour les débutants. Séances sur les quais de la Bastide ou en salle.",
    yearsExperience: 6,
    cancellationHours: 24,
    services: [
      service("demo-karim-1", "Séance de boxe", "boxe", 60, 50, "exterieur", "Technique, pattes d'ours et cardio"),
      service("demo-karim-2", "Boxe et renforcement en salle", "boxe", 60, 55, "salle", "Sac de frappe et circuit de renforcement"),
      service("demo-karim-3", "Séance à deux", "boxe", 60, 70, "exterieur", "Prix pour deux personnes"),
    ],
    diplomas: [{ title: "BPJEPS Boxe", issuer: "Ministère des Sports", year: 2019 }, STAPS],
    reviews: [
      { id: "r1", authorName: "Nicolas", rating: 5, serviceTitle: "Séance de boxe", comment: "Exigeant et bienveillant, j'ai perdu 6 kg en deux mois.", createdAt: "2026-12-05" },
      { id: "r2", authorName: "Laura", rating: 4.5, serviceTitle: "Boxe et renforcement en salle", comment: "Super pour se défouler après le travail.", createdAt: "2026-11-22" },
    ],
    ratingDetails: { pedagogy: 4.8, punctuality: 4.7, listening: 4.8, results: 4.9 },
    gallery: [
      { src: "/photos/boxe-gants.jpg", position: "60% center" },
      { src: "/photos/cross-training.jpg", position: "center 55%" },
      { src: "/photos/course-ville.jpg", position: "center 40%" },
      { src: "/photos/squat-salle.jpg", position: "center 35%" },
    ],
    languages: ["Français", "arabe"],
    audiences: ["Débutants", "Cardio", "Confiance en soi"],
    places: [
      { type: "exterieur", detail: "Quais de la Bastide, parc aux Angéliques" },
      { type: "salle", detail: "Salle partenaire à la Bastide" },
    ],
    hours: [9, 12.25, 18.5, 20],
    dayOff: 0,
  },
  {
    id: "demo-lea",
    slug: "lea-petit",
    name: "Léa Petit",
    headline: "Yoga vinyasa et Pilates, pour tous les niveaux",
    mainSport: "yoga",
    sports: ["yoga", "pilates"],
    neighborhood: "Caudéran",
    city: "Bordeaux",
    photoUrl: "/photos/coach-lea.jpg",
    photoPosition: "center 30%",
    rating: 5,
    reviewCount: 14,
    insured: true,
    bio: "Professeure de yoga certifiée, je propose des séances douces ou dynamiques selon votre forme du jour, en studio à Caudéran, chez vous ou en visio.",
    yearsExperience: 5,
    cancellationHours: 24,
    services: [
      service("demo-lea-1", "Yoga en studio", "yoga", 60, 40, "salle", "Vinyasa ou yin, tapis fournis"),
      service("demo-lea-2", "Yoga à domicile", "yoga", 60, 55, "domicile", "Chez vous, matériel apporté"),
      service("demo-lea-3", "Pilates en visio", "pilates", 45, 40, "visio", "Depuis votre salon"),
    ],
    diplomas: [{ title: "Yoga Alliance RYT 500", issuer: "Yoga Alliance", year: 2020 }, { title: "Certification Pilates Matwork", issuer: "Polestar Pilates", year: 2022 }],
    reviews: [
      { id: "r1", authorName: "Claire", rating: 5, comment: "Des séances apaisantes et très précises sur la posture.", createdAt: "2026-12-01" },
    ],
    ratingDetails: { pedagogy: 5, punctuality: 5, listening: 5, results: 4.9 },
    gallery: [
      { src: "/photos/yoga-tapis.jpg" },
      { src: "/photos/coach-lea-salle.jpg", position: "center 30%" },
      { src: "/photos/remise-en-forme.jpg", position: "center 45%" },
      { src: "/photos/petit-groupe.jpg", position: "center 40%" },
    ],
    languages: ["Français", "espagnol"],
    audiences: ["Débutants", "Mal de dos", "Gestion du stress"],
    places: [
      { type: "salle", detail: "Studio partenaire, avenue Louis-Barthou" },
      { type: "domicile", detail: "jusqu'à 4 km autour de Caudéran" },
      { type: "visio", detail: "Zoom" },
    ],
    hours: [8, 12.25, 12.5, 18, 19.5],
    dayOff: 2,
  },
  {
    id: "demo-thomas",
    slug: "thomas-roux",
    name: "Thomas Roux",
    headline: "Cross-training et cours en petit groupe",
    mainSport: "cross-training",
    sports: ["cross-training", "petit-groupe", "renforcement"],
    neighborhood: "Saint-Michel",
    city: "Bordeaux",
    photoUrl: "/photos/coach-thomas.jpg",
    photoPosition: "center 30%",
    rating: 4.7,
    reviewCount: 40,
    insured: true,
    bio: "Séances intenses mais encadrées, pensées pour progresser sans se blesser. Je coache seul ou en petit groupe de 4 personnes maximum, en salle à Saint-Michel.",
    yearsExperience: 10,
    cancellationHours: 24,
    services: [
      service("demo-thomas-1", "Cross-training en petit groupe", "petit-groupe", 60, 35, "salle", "4 personnes maximum, prix par personne"),
      service("demo-thomas-2", "Séance individuelle", "cross-training", 60, 55, "salle", "Préparation physique sur mesure"),
      service("demo-thomas-3", "Circuit en extérieur", "cross-training", 60, 45, "exterieur", "Parc des Berges"),
    ],
    diplomas: [BPJEPS, { title: "Certificat de préparateur physique", issuer: "INSEP", year: 2020 }],
    reviews: [
      { id: "r1", authorName: "Manon", rating: 4.5, comment: "Ambiance top, on se motive à plusieurs.", createdAt: "2026-11-18" },
      { id: "r2", authorName: "Antoine", rating: 5, comment: "Je n'ai jamais été aussi en forme.", createdAt: "2026-11-02" },
    ],
    ratingDetails: { pedagogy: 4.7, punctuality: 4.6, listening: 4.7, results: 4.8 },
    gallery: [
      { src: "/photos/cross-training.jpg", position: "center 55%" },
      { src: "/photos/petit-groupe.jpg", position: "center 40%" },
      { src: "/photos/cours-collectif.jpg", position: "center 40%" },
      { src: "/photos/squat-salle.jpg", position: "center 35%" },
    ],
    languages: ["Français"],
    audiences: ["Sportifs confirmés", "Petit groupe", "Préparation physique"],
    places: [
      { type: "salle", detail: "Box de cross-training, Saint-Michel" },
      { type: "exterieur", detail: "Parc des Berges" },
    ],
    hours: [7, 9, 12.5, 18.5],
    dayOff: 6,
  },
  {
    id: "demo-sarah",
    slug: "sarah-klein",
    name: "Sarah Klein",
    headline: "Remise en forme et post-partum, chez vous ou en visio",
    mainSport: "remise-en-forme",
    sports: ["remise-en-forme", "pilates"],
    neighborhood: "Saint-Seurin",
    city: "Bordeaux",
    photoUrl: "/photos/coach-sarah.jpg",
    photoPosition: "center 30%",
    rating: 4.9,
    reviewCount: 27,
    insured: false,
    bio: "Spécialisée dans la reprise après une grossesse, je propose un renforcement progressif du périnée, des abdominaux profonds et du dos, chez vous ou en visio.",
    yearsExperience: 7,
    cancellationHours: 48,
    services: [
      service("demo-sarah-1", "Séance à domicile", "remise-en-forme", 60, 55, "domicile", "Bilan postural et renforcement doux"),
      service("demo-sarah-2", "Séance en visio", "remise-en-forme", 60, 55, "visio", "Avec ou sans matériel"),
    ],
    packs: [
      { id: "demo-sarah-pack-5", serviceId: "demo-sarah-1", title: "Pack 5 séances à domicile", sessionCount: 5, priceCents: 25000, validityMonths: 3 },
    ],
    diplomas: [{ title: "BPJEPS Activités physiques pour tous", issuer: "Ministère des Sports", year: 2019 }],
    reviews: [
      { id: "r1", authorName: "Inès", rating: 5, comment: "Une reprise tout en douceur, exactement ce qu'il me fallait.", createdAt: "2026-11-25" },
    ],
    ratingDetails: { pedagogy: 4.9, punctuality: 4.9, listening: 5, results: 4.8 },
    gallery: [
      { src: "/photos/remise-en-forme.jpg", position: "center 45%" },
      { src: "/photos/yoga-tapis.jpg" },
      { src: "/photos/coach-lea-salle.jpg", position: "center 30%" },
      { src: "/photos/coach-programme.jpg", position: "center 40%" },
    ],
    languages: ["Français", "allemand"],
    audiences: ["Post-partum", "Mal de dos", "Reprise du sport"],
    places: [
      { type: "domicile", detail: "Bordeaux centre et Le Bouscat" },
      { type: "visio", detail: "Google Meet" },
    ],
    hours: [9.5, 10, 13],
    dayOff: 5,
  },
  {
    id: "demo-hugo",
    slug: "hugo-lambert",
    name: "Hugo Lambert",
    headline: "Préparation 10 km, semi et marathon",
    mainSport: "course-a-pied",
    sports: ["course-a-pied", "remise-en-forme"],
    neighborhood: "Bastide",
    city: "Bordeaux",
    photoUrl: "/photos/course-ville.jpg",
    photoPosition: "center 40%",
    rating: 4.8,
    reviewCount: 24,
    insured: true,
    bio: "Ancien athlète de demi-fond, je prépare les coureurs de tous niveaux sur les quais et au parc des Berges. Plan d'entraînement, technique de foulée et suivi des sorties.",
    yearsExperience: 9,
    cancellationHours: 24,
    services: [
      service("demo-hugo-1", "Séance découverte", "course-a-pied", 45, 30, "exterieur", "Test de vitesse et conseils de foulée"),
      service("demo-hugo-2", "Séance fractionné", "course-a-pied", 60, 45, "exterieur", "Travail de vitesse sur les quais"),
      service("demo-hugo-3", "Bilan et plan en visio", "course-a-pied", 45, 40, "visio", "Plan d'entraînement sur 8 semaines"),
    ],
    diplomas: [{ title: "DEJEPS Athlétisme", issuer: "Ministère des Sports", year: 2017 }, STAPS],
    reviews: [
      { id: "r1", authorName: "Thomas", rating: 5, comment: "Premier semi bouclé en 1 h 48 grâce à son plan.", createdAt: "2026-11-28" },
    ],
    ratingDetails: { pedagogy: 4.9, punctuality: 4.7, listening: 4.8, results: 4.9 },
    gallery: [
      { src: "/photos/running-quais.jpg" },
      { src: "/photos/course-noir-blanc.jpg", position: "center 35%" },
      { src: "/photos/course-ville.jpg", position: "center 40%" },
      { src: "/photos/remise-en-forme.jpg", position: "center 45%" },
    ],
    languages: ["Français", "anglais"],
    audiences: ["Débutants", "Marathon", "Trail"],
    places: [
      { type: "exterieur", detail: "Quais de Bordeaux et parc des Berges" },
      { type: "visio", detail: "Google Meet" },
    ],
    hours: [7, 8, 12, 18],
    dayOff: 0,
  },
  {
    id: "demo-ines",
    slug: "ines-garcia",
    name: "Inès Garcia",
    headline: "Pilates et renforcement du dos",
    mainSport: "pilates",
    sports: ["pilates", "yoga", "remise-en-forme"],
    neighborhood: "Nansouty",
    city: "Bordeaux",
    photoUrl: "/photos/remise-en-forme.jpg",
    photoPosition: "center 45%",
    rating: 5,
    reviewCount: 12,
    insured: true,
    bio: "Je propose un Pilates doux et précis, idéal pour soulager le dos et gagner en posture. Séances chez vous ou en visio.",
    yearsExperience: 5,
    cancellationHours: 48,
    services: [
      service("demo-ines-1", "Séance découverte", "pilates", 45, 35, "domicile", "Bilan postural et premiers exercices"),
      service("demo-ines-2", "Pilates à domicile", "pilates", 60, 55, "domicile", "Matériel fourni"),
      service("demo-ines-3", "Pilates en visio", "pilates", 45, 30, "visio", "Depuis votre salon"),
    ],
    diplomas: [{ title: "Certification Pilates Matwork", issuer: "Polestar Pilates", year: 2021 }, BPJEPS],
    reviews: [
      { id: "r1", authorName: "Claire", rating: 5, comment: "Mes douleurs de dos ont presque disparu.", createdAt: "2026-12-01" },
    ],
    ratingDetails: { pedagogy: 5, punctuality: 5, listening: 5, results: 4.9 },
    languages: ["Français", "espagnol"],
    audiences: ["Mal de dos", "Seniors"],
    places: [
      { type: "domicile", detail: "Nansouty, Saint-Genès et Talence" },
      { type: "visio", detail: "Zoom" },
    ],
    hours: [9, 10, 17, 19],
    dayOff: 2,
  },
  {
    id: "demo-maxime",
    slug: "maxime-dubois",
    name: "Maxime Dubois",
    headline: "Musculation et perte de poids",
    mainSport: "musculation",
    sports: ["musculation", "renforcement"],
    neighborhood: "Saint-Pierre",
    city: "Bordeaux",
    photoUrl: "/photos/squat-salle.jpg",
    photoPosition: "center 35%",
    rating: null,
    reviewCount: 0,
    insured: true,
    bio: "Nouveau sur TrainIT, je coache en salle au centre de Bordeaux. Objectif : des résultats visibles avec un suivi simple.",
    yearsExperience: 3,
    cancellationHours: 24,
    services: [
      service("demo-maxime-1", "Séance découverte", "musculation", 45, 30, "salle", "Bilan et premier entraînement"),
      service("demo-maxime-2", "Séance individuelle", "musculation", 60, 45, "salle", "Programme et suivi"),
    ],
    diplomas: [BPJEPS],
    reviews: [],
    ratingDetails: null,
    places: [{ type: "salle", detail: "Salle partenaire, Saint-Pierre" }],
    hours: [9, 13, 17, 20],
    dayOff: 6,
  },
];

const WEEKDAYS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"];

const clock = (hour: number) => `${Math.floor(hour)}:${String(Math.round((hour % 1) * 60)).padStart(2, "0")}`;

/** "Lundi au samedi 7:00 – 20:00", then the day off. */
function openingHours(seed: DemoSeed): { label: string; value: string }[] {
  const open = WEEKDAYS.map((_, index) => index).filter((index) => index !== seed.dayOff);
  const range = `${clock(Math.min(...seed.hours))} – ${clock(Math.max(...seed.hours) + 1)}`;
  const runs: number[][] = [];
  for (const index of open) {
    const last = runs.at(-1);
    if (last && last.at(-1) === index - 1) last.push(index);
    else runs.push([index]);
  }
  const rows = runs.map((run) => ({
    label: run.length === 1 ? WEEKDAYS[run[0]] : `${WEEKDAYS[run[0]]} au ${WEEKDAYS[run.at(-1)!].toLowerCase()}`,
    value: range,
  }));
  rows.push({ label: WEEKDAYS[seed.dayOff], value: "Fermé" });
  return rows;
}

function demoSlots(seed: DemoSeed, index: number, now: Date): Slot[] {
  const today = parisDay(now);
  const slots: Slot[] = [];
  for (let offset = 0; offset < 14; offset += 1) {
    const day = addDays(today, offset);
    const weekday = (new Date(`${day}T12:00:00Z`).getUTCDay() + 6) % 7;
    if (weekday === seed.dayOff) continue;
    seed.hours.forEach((hour, position) => {
      // Leave a few gaps so every coach does not look fully free.
      if ((offset + index + position) % 4 === 0) return;
      const start = parisTime(day, Math.floor(hour), Math.round((hour % 1) * 60));
      if (start.getTime() < now.getTime() + 60 * 60 * 1000) return;
      const end = new Date(start.getTime() + 60 * 60 * 1000);
      slots.push({ id: `${seed.id}-${day}-${String(hour).replace(".", "-")}`, startsAt: start.toISOString(), endsAt: end.toISOString() });
    });
  }
  return slots;
}

export function demoCoaches(now: Date): CoachProfile[] {
  return SEEDS.map((seed, index) => {
    const profile: Omit<CoachProfile, "slots" | "startingPriceCents" | "locationTypes" | "packs"> & Partial<DemoSeed> = { ...seed };
    delete profile.hours;
    delete profile.dayOff;
    return {
      ...profile,
      packs: seed.packs ?? [],
      openingHours: openingHours(seed),
      slots: demoSlots(seed, index, now),
      startingPriceCents: Math.min(...seed.services.map((item) => item.priceCents)),
      locationTypes: [...new Set(seed.services.map((item) => item.locationType))],
    };
  });
}
