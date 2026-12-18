import { z } from "zod";
import { SPORTS } from "@/lib/content/sports";

const sportSlugs = SPORTS.map((sport) => sport.slug) as [string, ...string[]];

export function slugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((value) => value || undefined);

export const coachProfileSchema = z.object({
  display_name: optionalText(40),
  main_sport: z.enum(sportSlugs).optional(),
  neighborhood: optionalText(60),
  years_experience: z.coerce.number().int().min(0).max(60).optional(),
  cancellation_hours: z.coerce.number().int().min(0).max(168).default(24),
  is_published: z.boolean().default(false),
  slug: z
    .string()
    .trim()
    .transform(slugify)
    .pipe(z.string().min(3, "L'adresse du profil doit faire au moins 3 caractères.")),
  headline: z
    .string()
    .trim()
    .min(10, "Votre accroche doit faire au moins 10 caractères.")
    .max(120, "Votre accroche doit faire au plus 120 caractères."),
  bio: z.string().trim().max(2000).optional(),
  city: z.string().trim().min(2).max(60).default("Bordeaux"),
  postal_code: z
    .string()
    .trim()
    .regex(/^\d{5}$/, "Code postal invalide.")
    .optional(),
  sports: z.array(z.enum(sportSlugs)).min(1, "Choisissez au moins un sport.").max(6),
});

export const serviceSchema = z.object({
  title: z.string().trim().min(3).max(80),
  description: z.string().trim().max(500).optional(),
  sport: z.enum(sportSlugs),
  duration_minutes: z.coerce.number().int().min(15).max(480),
  price_euros: z.coerce.number().min(5).max(1000),
  location_type: z.enum(["domicile", "exterieur", "salle", "visio"]),
});

export const slotSchema = z
  .object({
    starts_at: z.iso.datetime({ offset: true }),
    ends_at: z.iso.datetime({ offset: true }),
  })
  .refine((slot) => new Date(slot.ends_at) > new Date(slot.starts_at), {
    message: "La fin du créneau doit être après le début.",
  });

export function eurosToCents(euros: number): number {
  return Math.round(euros * 100);
}

/** Weekly slots: one start time, repeated on the same weekday for N weeks. */
export const slotSeriesSchema = z.object({
  date: z.iso.date("Choisissez une date."),
  time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Heure invalide."),
  duration_minutes: z.coerce.number().int().min(15).max(480),
  weeks: z.coerce.number().int().min(1).max(12).default(1),
});

export const diplomaSchema = z.object({
  title: z.string().trim().min(3, "Indiquez l'intitulé du diplôme.").max(120),
  issuer: optionalText(120),
  obtained_on: z.iso.date().optional().or(z.literal("").transform(() => undefined)),
  card_number: optionalText(40),
});

export const ALLOWED_DOCUMENT_TYPES = ["application/pdf", "image/jpeg", "image/png"];
export const MAX_DOCUMENT_BYTES = 4 * 1024 * 1024; // see next.config.ts
