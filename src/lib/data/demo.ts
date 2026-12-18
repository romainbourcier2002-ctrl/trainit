import { addDays, parisDay, parisTime } from "@/lib/time/paris";
import type { CoachProfile, Service, Slot } from "./types";

/**
 * Example coaches shown ONLY while Supabase is not configured (local preview,
 * design review). Pages display a notice saying these profiles are fictional.
 * They disappear as soon as the real database is connected.
 */

type DemoSeed = Omit<CoachProfile, "slots" | "startingPriceCents" | "locationTypes"> & {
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

const BPJEPS = { title: "BPJEPS Activités de la Forme", issuer: "Ministère des Sports", year: 2018 };
const STAPS = { title: "Licence STAPS Entraînement sportif", issuer: "Université de Bordeaux", year: 2016 };

const SEEDS: DemoSeed[] = [
  {
    id: "demo-camille",
    slug: "camille-roux",
    name: "Camille R.",
    headline: "Renforcement et remise en forme, à votre rythme",
    mainSport: "musculation",
    sports: ["musculation", "remise-en-forme"],
    neighborhood: "Chartrons",
    city: "Bordeaux",
    photoUrl: "/photos/coach-salle-sourire.jpg",
    photoPosition: "center 30%",
    rating: 4.9,
    reviewCount: 38,
    bio: "Coach diplômée depuis 7 ans, j'accompagne surtout des personnes qui reprennent le sport après une longue pause. On commence par un bilan, puis je construis un programme que vous pouvez tenir dans la durée.",
    yearsExperience: 7,
    cancellationHours: 24,
    services: [
      service("demo-camille-1", "Séance découverte", "musculation", 45, 35, "salle", "Bilan de forme et premier entraînement."),
      service("demo-camille-2", "Séance individuelle", "musculation", 60, 50, "salle", "Programme adapté à vos objectifs."),
      service("demo-camille-3", "Séance à domicile", "remise-en-forme", 60, 60, "domicile", "Avec ou sans matériel, chez vous."),
    ],
    diplomas: [BPJEPS, { title: "CQP Instructeur Fitness", issuer: "Branche sport", year: 2017 }],
    reviews: [
      { id: "r1", authorName: "Julie M.", rating: 5, comment: "Très à l'écoute, j'ai repris confiance en trois mois.", createdAt: "2026-12-02" },
      { id: "r2", authorName: "Karim B.", rating: 5, comment: "Séances variées et toujours à l'heure.", createdAt: "2026-11-20" },
      { id: "r3", authorName: "Sophie L.", rating: 4.5, comment: "Programme clair, je progresse chaque semaine.", createdAt: "2026-11-04" },
    ],
    ratingDetails: { pedagogy: 4.9, punctuality: 5, listening: 4.9, results: 4.8 },
    hours: [7, 9, 12, 18, 19],
    dayOff: 6,
  },
  {
    id: "demo-hugo",
    slug: "hugo-martin",
    name: "Hugo M.",
    headline: "Préparation 10 km, semi et marathon",
    mainSport: "course-a-pied",
    sports: ["course-a-pied", "remise-en-forme"],
    neighborhood: "Bastide",
    city: "Bordeaux",
    photoUrl: "/photos/course-ville.jpg",
    photoPosition: "center 40%",
    rating: 4.8,
    reviewCount: 24,
    bio: "Ancien athlète de demi-fond, je prépare les coureurs de tous niveaux sur les quais et au parc des Berges. Plan d'entraînement, technique de foulée et suivi des sorties.",
    yearsExperience: 9,
    cancellationHours: 24,
    services: [
      service("demo-hugo-1", "Séance découverte", "course-a-pied", 45, 30, "exterieur", "Test de vitesse et conseils de foulée."),
      service("demo-hugo-2", "Séance fractionné", "course-a-pied", 60, 45, "exterieur", "Travail de vitesse en petit groupe ou seul."),
      service("demo-hugo-3", "Bilan et plan en visio", "course-a-pied", 45, 40, "visio", "Plan d'entraînement sur 8 semaines."),
    ],
    diplomas: [{ title: "DEJEPS Athlétisme", issuer: "Ministère des Sports", year: 2017 }, STAPS],
    reviews: [
      { id: "r1", authorName: "Thomas G.", rating: 5, comment: "Premier semi bouclé en 1h48 grâce à son plan.", createdAt: "2026-11-28" },
      { id: "r2", authorName: "Emma R.", rating: 4.5, comment: "Très pédagogue sur la technique.", createdAt: "2026-11-10" },
    ],
    ratingDetails: { pedagogy: 4.9, punctuality: 4.7, listening: 4.8, results: 4.9 },
    hours: [7, 8, 12, 18],
    dayOff: 0,
  },
  {
    id: "demo-lea",
    slug: "lea-bernard",
    name: "Léa B.",
    headline: "Cross-training et préparation physique",
    mainSport: "cross-training",
    sports: ["cross-training", "musculation"],
    neighborhood: "Saint-Michel",
    city: "Bordeaux",
    photoUrl: "/photos/cross-training.jpg",
    photoPosition: "center 55%",
    rating: 4.9,
    reviewCount: 51,
    bio: "Séances intenses mais encadrées, pensées pour progresser sans se blesser. Je travaille en salle à Saint-Michel et en extérieur aux beaux jours.",
    yearsExperience: 6,
    cancellationHours: 24,
    services: [
      service("demo-lea-1", "Séance découverte", "cross-training", 45, 35, "salle", "Évaluation et initiation aux mouvements."),
      service("demo-lea-2", "Séance individuelle", "cross-training", 60, 55, "salle", "Préparation physique sur mesure."),
      service("demo-lea-3", "Séance en extérieur", "cross-training", 60, 45, "exterieur", "Circuit training au parc."),
    ],
    diplomas: [BPJEPS, { title: "Certificat de préparateur physique", issuer: "INSEP", year: 2020 }],
    reviews: [
      { id: "r1", authorName: "Nicolas P.", rating: 5, comment: "Exigeante et bienveillante, exactement ce qu'il me fallait.", createdAt: "2026-12-05" },
      { id: "r2", authorName: "Laura D.", rating: 5, comment: "Je n'ai jamais été aussi en forme.", createdAt: "2026-11-22" },
    ],
    ratingDetails: { pedagogy: 4.9, punctuality: 4.9, listening: 4.8, results: 5 },
    hours: [8, 12, 13, 18, 20],
    dayOff: 6,
  },
  {
    id: "demo-ines",
    slug: "ines-garcia",
    name: "Inès G.",
    headline: "Pilates et renforcement du dos",
    mainSport: "pilates",
    sports: ["pilates", "yoga", "remise-en-forme"],
    neighborhood: "Nansouty",
    city: "Bordeaux",
    photoUrl: "/photos/remise-en-forme.jpg",
    photoPosition: "center 45%",
    rating: 5,
    reviewCount: 12,
    bio: "Je propose un Pilates doux et précis, idéal pour soulager le dos et gagner en posture. Séances chez vous ou en visio.",
    yearsExperience: 5,
    cancellationHours: 48,
    services: [
      service("demo-ines-1", "Séance découverte", "pilates", 45, 35, "domicile", "Bilan postural et premiers exercices."),
      service("demo-ines-2", "Pilates à domicile", "pilates", 60, 55, "domicile", "Matériel fourni."),
      service("demo-ines-3", "Pilates en visio", "pilates", 45, 30, "visio", "Depuis votre salon."),
    ],
    diplomas: [{ title: "Certification Pilates Matwork", issuer: "Polestar Pilates", year: 2021 }, BPJEPS],
    reviews: [
      { id: "r1", authorName: "Claire V.", rating: 5, comment: "Mes douleurs de dos ont presque disparu.", createdAt: "2026-12-01" },
    ],
    ratingDetails: { pedagogy: 5, punctuality: 5, listening: 5, results: 4.9 },
    hours: [9, 10, 17, 19],
    dayOff: 2,
  },
  {
    id: "demo-yanis",
    slug: "yanis-dubois",
    name: "Yanis D.",
    headline: "Musculation, prise de masse et force",
    mainSport: "musculation",
    sports: ["musculation", "boxe"],
    neighborhood: "Caudéran",
    city: "Bordeaux",
    photoUrl: "/photos/musculation-barre.jpg",
    photoPosition: "center 30%",
    rating: 4.7,
    reviewCount: 19,
    bio: "Spécialiste de la force et de la technique sur les mouvements de base. Je vous apprends à vous entraîner seul en toute sécurité.",
    yearsExperience: 8,
    cancellationHours: 24,
    services: [
      service("demo-yanis-1", "Séance individuelle", "musculation", 60, 55, "salle", "Technique et programme de force."),
      service("demo-yanis-2", "Boxe anglaise", "boxe", 60, 50, "salle", "Cardio, technique et sac de frappe."),
    ],
    diplomas: [BPJEPS, STAPS],
    reviews: [
      { id: "r1", authorName: "Antoine F.", rating: 5, comment: "+20 kg au squat en deux mois, sans douleur.", createdAt: "2026-11-30" },
    ],
    ratingDetails: { pedagogy: 4.8, punctuality: 4.6, listening: 4.7, results: 4.8 },
    hours: [7, 12, 19, 20],
    dayOff: 3,
  },
  {
    id: "demo-thomas",
    slug: "thomas-lefevre",
    name: "Thomas L.",
    headline: "Remise en forme en petits groupes",
    mainSport: "remise-en-forme",
    sports: ["remise-en-forme", "cross-training"],
    neighborhood: "Mérignac",
    city: "Mérignac",
    photoUrl: "/photos/cours-collectif.jpg",
    photoPosition: "center 40%",
    rating: 4.6,
    reviewCount: 31,
    bio: "Des séances conviviales pour reprendre une activité régulière. Seul ou à plusieurs, en salle ou au parc de Bourran.",
    yearsExperience: 10,
    cancellationHours: 12,
    services: [
      service("demo-thomas-1", "Séance individuelle", "remise-en-forme", 60, 40, "exterieur", "Remise en forme progressive."),
      service("demo-thomas-2", "Séance à deux", "remise-en-forme", 60, 30, "exterieur", "Tarif par personne."),
    ],
    diplomas: [BPJEPS],
    reviews: [
      { id: "r1", authorName: "Manon T.", rating: 4.5, comment: "Ambiance top, on se motive à deux.", createdAt: "2026-11-18" },
    ],
    ratingDetails: { pedagogy: 4.6, punctuality: 4.5, listening: 4.7, results: 4.5 },
    hours: [8, 10, 18],
    dayOff: 1,
  },
  {
    id: "demo-sarah",
    slug: "sarah-moreau",
    name: "Sarah M.",
    headline: "Course à pied et trail, en ville ou en visio",
    mainSport: "course-a-pied",
    sports: ["course-a-pied"],
    neighborhood: "Talence",
    city: "Talence",
    photoUrl: "/photos/course-noir-blanc.jpg",
    photoPosition: "center 35%",
    rating: 4.8,
    reviewCount: 17,
    bio: "Traileuse et coach, je vous aide à courir plus loin sans vous blesser. Suivi de vos sorties et bilans réguliers en visio.",
    yearsExperience: 4,
    cancellationHours: 24,
    services: [
      service("demo-sarah-1", "Sortie accompagnée", "course-a-pied", 60, 40, "exterieur", "Allure, souffle et technique."),
      service("demo-sarah-2", "Bilan en visio", "course-a-pied", 30, 25, "visio", "Analyse de vos sorties."),
    ],
    diplomas: [{ title: "BPJEPS Activités physiques pour tous", issuer: "Ministère des Sports", year: 2022 }],
    reviews: [
      { id: "r1", authorName: "Pierre A.", rating: 5, comment: "Mon premier trail de 30 km sans douleur.", createdAt: "2026-11-25" },
    ],
    ratingDetails: { pedagogy: 4.8, punctuality: 4.9, listening: 4.8, results: 4.7 },
    hours: [7, 12, 18, 19],
    dayOff: 4,
  },
  {
    id: "demo-maxime",
    slug: "maxime-petit",
    name: "Maxime P.",
    headline: "Musculation et perte de poids",
    mainSport: "musculation",
    sports: ["musculation", "remise-en-forme"],
    neighborhood: "Saint-Pierre",
    city: "Bordeaux",
    photoUrl: "/photos/squat-salle.jpg",
    photoPosition: "center 35%",
    rating: null,
    reviewCount: 0,
    bio: "Nouveau sur TrainIT, je coache en salle au centre de Bordeaux. Objectif : des résultats visibles avec un suivi simple.",
    yearsExperience: 3,
    cancellationHours: 24,
    services: [
      service("demo-maxime-1", "Séance découverte", "musculation", 45, 30, "salle", "Bilan et premier entraînement."),
      service("demo-maxime-2", "Séance individuelle", "musculation", 60, 45, "salle", "Programme et suivi."),
    ],
    diplomas: [BPJEPS],
    reviews: [],
    ratingDetails: null,
    hours: [9, 13, 17, 20],
    dayOff: 6,
  },
];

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
      const start = parisTime(day, hour);
      if (start.getTime() < now.getTime() + 60 * 60 * 1000) return;
      const end = new Date(start.getTime() + 60 * 60 * 1000);
      slots.push({ id: `${seed.id}-${day}-${hour}`, startsAt: start.toISOString(), endsAt: end.toISOString() });
    });
  }
  return slots;
}

export function demoCoaches(now: Date): CoachProfile[] {
  return SEEDS.map((seed, index) => {
    const profile: Omit<CoachProfile, "slots" | "startingPriceCents" | "locationTypes"> & Partial<DemoSeed> = { ...seed };
    delete profile.hours;
    delete profile.dayOff;
    return {
      ...profile,
      slots: demoSlots(seed, index, now),
      startingPriceCents: Math.min(...seed.services.map((item) => item.priceCents)),
      locationTypes: [...new Set(seed.services.map((item) => item.locationType))],
    };
  });
}
