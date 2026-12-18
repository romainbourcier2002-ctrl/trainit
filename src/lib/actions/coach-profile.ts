"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth";
import { coachProfileSchema, eurosToCents, serviceSchema, slotSchema } from "@/lib/coach/validation";
import { createClient } from "@/lib/supabase/server";

export type FormState = { error?: string; message?: string } | undefined;

function firstError(error: { issues: { message: string }[] }) {
  return error.issues[0]?.message ?? "Formulaire invalide.";
}

/** Creates or updates the signed-in coach's public profile (RLS applies). */
export async function saveCoachProfile(_: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser("coach");
  const parsed = coachProfileSchema.safeParse({
    slug: formData.get("slug"),
    headline: formData.get("headline"),
    bio: formData.get("bio") || undefined,
    city: formData.get("city") || undefined,
    postal_code: formData.get("postal_code") || undefined,
    sports: formData.getAll("sports"),
  });
  if (!parsed.success) return { error: firstError(parsed.error) };

  const supabase = await createClient();
  const { data: existing } = await supabase.from("coaches").select("id").eq("id", user.id).maybeSingle();

  const { error } = existing
    ? await supabase.from("coaches").update(parsed.data).eq("id", user.id)
    : await supabase.from("coaches").insert({ id: user.id, ...parsed.data });

  if (error?.code === "23505") return { error: "Cette adresse de profil est déjà prise." };
  if (error) return { error: "L'enregistrement a échoué. Réessayez." };

  revalidatePath("/espace-coach");
  return { message: "Profil enregistré." };
}

export async function addService(_: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser("coach");
  const parsed = serviceSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: firstError(parsed.error) };

  const { price_euros, ...service } = parsed.data;
  const supabase = await createClient();
  const { error } = await supabase
    .from("services")
    .insert({ ...service, coach_id: user.id, price_cents: eurosToCents(price_euros) });
  if (error) return { error: "La séance n'a pas pu être ajoutée." };

  revalidatePath("/espace-coach/profil");
  return { message: "Séance ajoutée." };
}

export async function addSlot(_: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser("coach");
  const parsed = slotSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: firstError(parsed.error) };
  if (new Date(parsed.data.starts_at) <= new Date()) return { error: "Choisissez un créneau à venir." };

  const supabase = await createClient();
  const { error } = await supabase.from("availability_slots").insert({ ...parsed.data, coach_id: user.id });
  if (error) return { error: "Le créneau n'a pas pu être ajouté." };

  revalidatePath("/espace-coach/profil");
  return { message: "Créneau ajouté." };
}
