import type { BookingRow, BookingStatus } from "@/lib/supabase/types";

/**
 * Escrow model (Stripe Connect "separate charges and transfers"):
 * 1. The athlete pays the platform through Stripe Checkout -> "confirmed".
 * 2. After the session, the coach enters the athlete's PIN -> "completed",
 *    and the platform transfers the coach's share to their connected account.
 * 3. Cancellations before completion are refunded to the athlete.
 */
const TRANSITIONS: Record<BookingStatus, BookingStatus[]> = {
  pending_payment: ["confirmed", "cancelled"],
  confirmed: ["completed", "refunded", "disputed"],
  completed: ["disputed"],
  cancelled: [],
  refunded: [],
  disputed: ["completed", "refunded"],
};

export function canTransition(from: BookingStatus, to: BookingStatus): boolean {
  return TRANSITIONS[from].includes(to);
}

/** Amount transferred to the coach once the session is validated. */
export function coachPayoutCents(
  booking: Pick<BookingRow, "price_cents" | "platform_fee_cents">,
): number {
  return Math.max(0, booking.price_cents - booking.platform_fee_cents);
}

/** A coach may validate a session only once it has started. */
export function canValidateSession(
  booking: Pick<BookingRow, "status" | "starts_at">,
  now: Date = new Date(),
): boolean {
  return booking.status === "confirmed" && new Date(booking.starts_at) <= now;
}
