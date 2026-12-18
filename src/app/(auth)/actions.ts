"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { isSupabaseConfigured, siteUrl } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";

export type AuthState = { error?: string; message?: string } | undefined;

const NOT_CONFIGURED = "Les comptes ne sont pas encore ouverts. Revenez très bientôt.";

/** Only internal paths, never "//host" or absolute URLs. */
function safeNext(value: string | undefined): string | undefined {
  return value && value.startsWith("/") && !value.startsWith("//") ? value : undefined;
}

const signUpSchema = z.object({
  role: z.enum(["athlete", "coach"]),
  first_name: z.string().trim().min(1, "Indiquez votre prénom."),
  last_name: z.string().trim().min(1, "Indiquez votre nom."),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9 +().-]{0,20}$/, "Numéro de téléphone invalide.")
    .optional(),
  email: z.email("Adresse e-mail invalide."),
  password: z.string().min(8, "Le mot de passe doit faire au moins 8 caractères."),
  cgu: z.literal("on", { error: "Acceptez les conditions générales pour continuer." }),
  suite: z.string().optional(),
});

export async function signUp(_: AuthState, formData: FormData): Promise<AuthState> {
  if (!isSupabaseConfigured()) return { error: NOT_CONFIGURED };

  const parsed = signUpSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message };
  const { email, password, suite, role, first_name, last_name, phone } = parsed.data;
  const meta = { role, first_name, last_name, phone };
  const next = safeNext(suite) ?? (meta.role === "coach" ? "/espace-coach" : "/espace-sportif");

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: meta,
      emailRedirectTo: `${siteUrl()}/auth/confirm?suite=${encodeURIComponent(next)}`,
    },
  });
  if (error) return { error: "L'inscription a échoué. Vérifiez vos informations et réessayez." };

  // Email confirmation turned off in Supabase: the user is signed in already.
  if (data.session) redirect(next);

  return {
    message: "Votre compte est créé. Cliquez sur le lien reçu par e-mail pour l'activer : vous reviendrez ici.",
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

  const role = data.user.user_metadata?.role === "coach" ? "coach" : "athlete";
  redirect(safeNext(parsed.data.suite) ?? (role === "coach" ? "/espace-coach" : "/espace-sportif"));
}

export async function signOut() {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  redirect("/");
}
