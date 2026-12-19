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
  // "cancelled" from confirmed: a pack session cancelled in time goes back
  // on the pack instead of being refunded.
  confirmed: ["completed", "refunded", "disputed", "cancelled"],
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

/** The athlete may cancel for a full refund up to `cancellationHours` before the start. */
export function canAthleteCancel(
  booking: Pick<BookingRow, "status" | "starts_at">,
  cancellationHours: number,
  now: Date = new Date(),
): boolean {
  const deadline = new Date(booking.starts_at).getTime() - cancellationHours * 60 * 60 * 1000;
  return booking.status === "confirmed" && now.getTime() <= deadline;
}

/** Hours after the end of a session before an admin decides (Romain, 18 Dec 2026). */
export const ADMIN_DECISION_DELAY_HOURS = 72;

/** No code entered 72 hours after the session ended: an admin pays or refunds. */
export function needsAdminDecision(
  booking: Pick<BookingRow, "status" | "ends_at">,
  now: Date = new Date(),
): boolean {
  const limit = new Date(booking.ends_at).getTime() + ADMIN_DECISION_DELAY_HOURS * 60 * 60 * 1000;
  return (booking.status === "confirmed" || booking.status === "disputed") && now.getTime() > limit;
}
