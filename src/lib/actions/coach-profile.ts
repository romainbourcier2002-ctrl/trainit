"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireUser } from "@/lib/auth";
import {
  ALLOWED_DOCUMENT_TYPES,
  MAX_DOCUMENT_BYTES,
  coachProfileSchema,
  diplomaSchema,
  eurosToCents,
  serviceSchema,
  slotSeriesSchema,
} from "@/lib/coach/validation";
import { getPlan } from "@/lib/pricing";
import { createClient } from "@/lib/supabase/server";
import type { CoachRow } from "@/lib/supabase/types";
import { addDays, parisTime } from "@/lib/time/paris";

export type FormState = { error?: string; message?: string } | undefined;

function firstError(error: { issues: { message: string }[] }) {
  return error.issues[0]?.message ?? "Formulaire invalide.";
}

function fileFrom(formData: FormData, name: string): File | null {
  const value = formData.get(name);
  return value instanceof File && value.size > 0 ? value : null;
}

const extension = (file: File) =>
  file.type === "application/pdf" ? "pdf" : file.type === "image/png" ? "png" : "jpg";

/** Creates or updates the signed-in coach's public profile (RLS applies). */
export async function saveCoachProfile(_: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser("coach");
  const parsed = coachProfileSchema.safeParse({
    display_name: formData.get("display_name") ?? undefined,
    slug: formData.get("slug"),
    headline: formData.get("headline"),
    bio: formData.get("bio") || undefined,
    main_sport: formData.get("main_sport") || undefined,
    neighborhood: formData.get("neighborhood") ?? undefined,
    city: formData.get("city") || undefined,
    postal_code: formData.get("postal_code") || undefined,
    years_experience: formData.get("years_experience") || undefined,
    cancellation_hours: formData.get("cancellation_hours") || undefined,
    is_published: formData.get("is_published") === "on",
    sports: formData.getAll("sports"),
  });
  if (!parsed.success) return { error: firstError(parsed.error) };

  const supabase = await createClient();
  const values: Partial<CoachRow> & { slug: string } = { ...parsed.data };
  if (parsed.data.main_sport && !parsed.data.sports.includes(parsed.data.main_sport)) {
    values.sports = [parsed.data.main_sport, ...parsed.data.sports];
  }

  const photo = fileFrom(formData, "photo");
  if (photo) {
    if (!["image/jpeg", "image/png"].includes(photo.type) || photo.size > MAX_DOCUMENT_BYTES) {
      return { error: "La photo doit être un JPG ou un PNG de moins de 4 Mo." };
    }
    const path = `${user.id}/photo-${Date.now()}.${extension(photo)}`;
    const { error } = await supabase.storage.from("coach-photos").upload(path, photo, { contentType: photo.type });
    if (error) return { error: "La photo n'a pas pu être envoyée. Réessayez." };
    values.photo_path = path;
  }

  const { data: existing } = await supabase.from("coaches").select("id").eq("id", user.id).maybeSingle();
  const { error } = existing
    ? await supabase.from("coaches").update(values).eq("id", user.id)
    : await supabase.from("coaches").insert({ id: user.id, ...values });

  if (error?.code === "23505") return { error: "Cette adresse de profil est déjà prise. Choisissez-en une autre." };
  if (error) return { error: "L'enregistrement a échoué. Réessayez." };

  revalidatePath("/espace-coach", "layout");
  return { message: "Profil enregistré." };
}

export async function addService(_: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser("coach");
  const parsed = serviceSchema.safeParse({
    ...Object.fromEntries(formData),
    description: formData.get("description") || undefined,
  });
  if (!parsed.success) return { error: firstError(parsed.error) };

  const { price_euros, ...service } = parsed.data;
  const supabase = await createClient();

  const [{ data: coach }, { count }] = await Promise.all([
    supabase.from("coaches").select("subscription_plan").eq("id", user.id).maybeSingle(),
    supabase.from("services").select("id", { count: "exact", head: true }).eq("coach_id", user.id).eq("is_active", true),
  ]);
  const plan = getPlan(coach?.subscription_plan ?? "starter");
  if (plan?.maxServices && (count ?? 0) >= plan.maxServices) {
    return {
      error: `Votre formule ${plan.name} permet ${plan.maxServices} prestations en ligne. Masquez-en une ou changez de formule.`,
    };
  }
  const { error } = await supabase
    .from("services")
    .insert({ ...service, coach_id: user.id, price_cents: eurosToCents(price_euros) });
  if (error) {
    return { error: "La prestation n'a pas pu être ajoutée. Complétez d'abord votre profil." };
  }

  revalidatePath("/espace-coach", "layout");
  return { message: "Prestation ajoutée." };
}

export async function setServiceActive(formData: FormData) {
  const user = await requireUser("coach");
  const id = z.uuid().safeParse(formData.get("service_id"));
  if (!id.success) return;
  const supabase = await createClient();
  await supabase
    .from("services")
    .update({ is_active: formData.get("active") === "true" })
    .eq("id", id.data)
    .eq("coach_id", user.id);
  revalidatePath("/espace-coach", "layout");
}

/** Adds one slot, or the same slot every week for up to 12 weeks. */
export async function addSlots(_: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser("coach");
  const parsed = slotSeriesSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: firstError(parsed.error) };

  const { date, time, duration_minutes, weeks } = parsed.data;
  const [hour, minute] = time.split(":").map(Number);
  const now = Date.now();
  const rows = Array.from({ length: weeks }, (_, week) => {
    const start = parisTime(addDays(date, week * 7), hour, minute);
    return {
      coach_id: user.id,
      starts_at: start.toISOString(),
      ends_at: new Date(start.getTime() + duration_minutes * 60 * 1000).toISOString(),
    };
  }).filter((row) => Date.parse(row.starts_at) > now);
  if (!rows.length) return { error: "Choisissez un créneau à venir." };

  const supabase = await createClient();
  const { error } = await supabase.from("availability_slots").insert(rows);
  if (error) return { error: "Les créneaux n'ont pas pu être ajoutés. Complétez d'abord votre profil." };

  revalidatePath("/espace-coach", "layout");
  return { message: rows.length > 1 ? `${rows.length} créneaux ajoutés.` : "Créneau ajouté." };
}

export async function deleteSlot(formData: FormData) {
  const user = await requireUser("coach");
  const id = z.uuid().safeParse(formData.get("slot_id"));
  if (!id.success) return;
  const supabase = await createClient();
  await supabase
    .from("availability_slots")
    .delete()
    .eq("id", id.data)
    .eq("coach_id", user.id)
    .eq("is_booked", false);
  revalidatePath("/espace-coach", "layout");
}

/** Uploads a diploma scan to the private bucket; an admin reviews it. */
export async function uploadDiploma(_: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser("coach");
  const parsed = diplomaSchema.safeParse({
    title: formData.get("title"),
    issuer: formData.get("issuer") ?? undefined,
    obtained_on: formData.get("obtained_on") ?? undefined,
    card_number: formData.get("card_number") ?? undefined,
  });
  if (!parsed.success) return { error: firstError(parsed.error) };

  const file = fileFrom(formData, "document");
  if (!file) return { error: "Ajoutez le scan ou la photo du diplôme." };
  if (!ALLOWED_DOCUMENT_TYPES.includes(file.type) || file.size > MAX_DOCUMENT_BYTES) {
    return { error: "Le document doit être un PDF, un JPG ou un PNG de moins de 4 Mo." };
  }

  const supabase = await createClient();
  const { data: coach } = await supabase.from("coaches").select("id").eq("id", user.id).maybeSingle();
  if (!coach) return { error: "Complétez d'abord votre profil." };

  const path = `${user.id}/${Date.now()}.${extension(file)}`;
  const upload = await supabase.storage.from("diplomas").upload(path, file, { contentType: file.type });
  if (upload.error) return { error: "Le document n'a pas pu être envoyé. Réessayez." };

  const { error } = await supabase
    .from("diplomas")
    .insert({ ...parsed.data, coach_id: user.id, document_path: path, status: "pending" });
  if (error) return { error: "Le diplôme n'a pas pu être enregistré. Réessayez." };

  revalidatePath("/espace-coach", "layout");
  return { message: "Diplôme envoyé. Nous le vérifions sous 48 h ouvrées." };
}
