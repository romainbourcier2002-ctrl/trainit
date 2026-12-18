import { NextResponse, type NextRequest } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { releasePendingBooking } from "@/lib/booking/release";
import { createAdminClient } from "@/lib/supabase/server";

/** Stripe Checkout "back" link: frees the slot and returns to the booking page. */
export async function GET(request: NextRequest, { params }: RouteContext<"/api/reservations/[id]/abandon">) {
  const { id } = await params;
  const coach = request.nextUrl.searchParams.get("coach") ?? "";
  const user = await getCurrentUser();

  if (user) {
    const db = createAdminClient();
    const { data: booking } = await db
      .from("bookings")
      .select("id")
      .eq("id", id)
      .eq("athlete_id", user.id)
      .eq("status", "pending_payment")
      .maybeSingle();
    if (booking) await releasePendingBooking(db, booking.id);
  }

  const back = /^[a-z0-9-]+$/.test(coach) ? `/reserver/${coach}?paiement=annule` : "/coachs";
  return NextResponse.redirect(new URL(back, request.nextUrl.origin));
}
