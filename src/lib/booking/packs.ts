import type { BookingRow, PackPurchaseRow } from "@/lib/supabase/types";

/**
 * Packs: several sessions of one service paid at once. The payment is held
 * like a single booking. Each session booked with the pack carries its share
 * of the price, and the coach receives that share when they enter the
 * athlete's code. A session cancelled in time goes back on the pack.
 */

type PackBooking = Pick<BookingRow, "status" | "price_cents">;

/** Sessions that use up the pack: every booking except cancelled ones. */
function used(bookings: PackBooking[]) {
  return bookings.filter((booking) => booking.status !== "cancelled");
}

export function sessionsLeft(purchase: Pick<PackPurchaseRow, "session_count">, bookings: PackBooking[]): number {
  return Math.max(0, purchase.session_count - used(bookings).length);
}

/**
 * Price share of the next session. Shares add up to the pack price exactly:
 * each one is the unallocated amount divided by the sessions left, rounded
 * down, and the last session takes what remains.
 */
export function nextSessionShareCents(
  purchase: Pick<PackPurchaseRow, "session_count" | "price_cents">,
  bookings: PackBooking[],
): number {
  const left = sessionsLeft(purchase, bookings);
  if (left === 0) return 0;
  const allocated = used(bookings).reduce((sum, booking) => sum + booking.price_cents, 0);
  const remaining = Math.max(0, purchase.price_cents - allocated);
  return left === 1 ? remaining : Math.floor(remaining / left);
}

/** A paid pack can be used until it expires and while sessions are left. */
export function canUsePack(
  purchase: Pick<PackPurchaseRow, "status" | "expires_at" | "session_count">,
  bookings: PackBooking[],
  now: Date = new Date(),
): boolean {
  if (purchase.status !== "paid" || !purchase.expires_at) return false;
  return new Date(purchase.expires_at).getTime() > now.getTime() && sessionsLeft(purchase, bookings) > 0;
}

/** Expiry date: same day, `months` months after the payment. */
export function packExpiry(paidAt: Date, months: number): Date {
  const expiry = new Date(paidAt);
  expiry.setUTCMonth(expiry.getUTCMonth() + months);
  return expiry;
}
