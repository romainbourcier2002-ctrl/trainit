import type { EmailOtpType } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

/** Email confirmation link target (Supabase "token_hash" flow). */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;

  if (tokenHash && type) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.verifyOtp({ type, token_hash: tokenHash });
    if (!error) {
      const role = data.user?.user_metadata?.role;
      return NextResponse.redirect(
        new URL(role === "coach" ? "/espace-coach" : "/espace-sportif", origin),
      );
    }
  }

  return NextResponse.redirect(new URL("/connexion?erreur=lien", origin));
}
