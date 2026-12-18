import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { isSupabaseConfigured } from "@/lib/env";
import { createClient } from "@/lib/supabase/server";
import type { ProfileRow, UserRole } from "@/lib/supabase/types";

export type CurrentUser = { id: string; email: string | null; profile: ProfileRow };

/** Data access layer: the single place that reads the signed-in user. */
export async function getCurrentUser(): Promise<CurrentUser | null> {
  // Always read the request so private pages are never prerendered.
  await cookies();
  if (!isSupabaseConfigured()) return null;
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (!claims?.sub) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", claims.sub)
    .maybeSingle();
  if (!profile) return null;

  return { id: claims.sub, email: (claims.email as string | undefined) ?? null, profile };
}

export async function requireUser(role?: UserRole): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/connexion");
  if (role && user.profile.role !== role && user.profile.role !== "admin") {
    redirect(user.profile.role === "coach" ? "/espace-coach" : "/espace-sportif");
  }
  return user;
}

export function homeFor(role: UserRole): string {
  return role === "coach" ? "/espace-coach" : "/espace-sportif";
}
