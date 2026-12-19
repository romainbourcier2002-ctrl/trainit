import "server-only";
import type { createAdminClient } from "@/lib/supabase/server";

type Db = ReturnType<typeof createAdminClient>;

/** Cancels an unpaid booking and frees its slot. Safe to call twice. */
export async function releasePendingBooking(db: Db, bookingId: string) {
  const { data: booking } = await db
    .from("bookings")
    .update({ status: "cancelled", cancelled_at: new Date().toISOString() })
    .eq("id", bookingId)
    .eq("status", "pending_payment")
    .select("slot_id, pack_purchase_id")
    .maybeSingle();
  if (booking?.slot_id) {
    await db.from("availability_slots").update({ is_booked: false }).eq("id", booking.slot_id);
  }
  // A pack bought with this first session was never paid either.
  if (booking?.pack_purchase_id) {
    await db
      .from("pack_purchases")
      .update({ status: "cancelled" })
      .eq("id", booking.pack_purchase_id)
      .eq("status", "pending_payment");
  }
}
