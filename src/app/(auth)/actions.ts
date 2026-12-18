"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { isSupabaseConfigured, siteUrl } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

export type AuthState = { error?: string; message?: string } | undefined;

const NOT_CONFIGURED = "Les comptes ne sont pas encore ouverts. Revenez très bientôt !";

const signUpSchema = z.object({
  role: z.enum(["athlete", "coach"]),
  first_name: z.string().trim().min(1, "Indiquez votre prénom."),
  last_name: z.string().trim().min(1, "Indiquez votre nom."),
  email: z.email("Adresse e-mail invalide."),
  password: z.string().min(8, "Le mot de passe doit faire au moins 8 caractères."),
});

export async function signUp(_: AuthState, formData: FormData): Promise<AuthState> {
  if (!isSupabaseConfigured()) return { error: NOT_CONFIGURED };

  const parsed = signUpSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message };
  const { email, password, ...meta } = parsed.data;

  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: meta,
      emailRedirectTo: `${siteUrl()}/auth/confirm`,
    },
  });
  if (error) return { error: "L'inscription a échoué. Vérifiez vos informations et réessayez." };

  return {
    message: "Votre compte est créé. Un e-mail de confirmation vient de vous être envoyé.",
  };
}

const signInSchema = z.object({
  email: z.email("Adresse e-mail invalide."),
  password: z.string().min(1, "Indiquez votre mot de passe."),
  suite: z.string().optional(),
});

export async function signIn(_: AuthState, formData: FormData): Promise<AuthState> {
  if (!isSupabaseConfigured()) return { error: NOT_CONFIGURED };

  const parsed = signInSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message };

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });
  if (error || !data.user) return { error: "E-mail ou mot de passe incorrect." };

  const suite = parsed.data.suite;
  const role = data.user.user_metadata?.role === "coach" ? "coach" : "athlete";
  // Only allow internal redirects.
  redirect(
    suite?.startsWith("/") && !suite.startsWith("//")
      ? suite
      : role === "coach"
        ? "/espace-coach"
        : "/espace-sportif",
  );
}

export async function signOut() {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  redirect("/");
}
