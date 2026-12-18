import "server-only";
import { createServerClient } from "@supabase/ssr";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { requireServerEnv, supabasePublicEnv } from "@/lib/env";
import type { Database } from "./types";

/** Supabase client bound to the current user's session (RLS applies). */
export async function createClient() {
  const env = supabasePublicEnv();
  const cookieStore = await cookies();

  return createServerClient<Database>(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            for (const { name, value, options } of cookiesToSet) {
              cookieStore.set(name, value, options);
            }
          } catch {
            // Called from a Server Component: cookies are refreshed by the proxy.
          }
        },
      },
    },
  );
}

/**
 * Privileged client for trusted server code only (webhooks, jobs).
 * Bypasses RLS: never use it with user-controlled filters.
 */
export function createAdminClient() {
  const env = supabasePublicEnv();
  return createSupabaseClient<Database>(
    env.NEXT_PUBLIC_SUPABASE_URL,
    requireServerEnv("SUPABASE_SECRET_KEY"),
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
}
