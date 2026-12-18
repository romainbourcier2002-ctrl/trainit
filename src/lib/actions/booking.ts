"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { requireUser } from "@/lib/auth";
import { canValidateSession, coachPayoutCents } from "@/lib/booking/escrow";
import { generatePin, isWellFormedPin, MAX_PIN_ATTEMPTS, normalizePin, pinsMatch } from "@/lib/booking/pin";
import { createBookingCheckout, releaseToCoach } from "@/lib/stripe/server";
import { createAdminClient, createClient } from "@/lib/supabase/server";

export type ActionState = { error?: string; message?: string } | undefined;

const createBookingSchema = z.object({
  service_id: z.uuid(),
  slot_id: z.uuid(),
});

/**
 * Athlete books a slot: creates the booking and its PIN, then sends the
 * athlete to Stripe Checkout. Prices are always read from the database.
 */
export async function createBooking(_: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireUser("athlete");
  const parsed = createBookingSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: "Choisissez une séance et un créneau." };

  const supabase = await createClient();
  const { data: service } = await supabase
    .from("services")
    .select("*")
    .eq("id", parsed.data.service_id)
    .eq("is_active", true)
    .maybeSingle();
  if (!service) return { error: "Cette séance n'est plus disponible." };

  const admin = createAdminClient();

  // Claim the slot atomically so two athletes can't book it at once.
  const { data: slot } = await admin
    .from("availability_slots")
    .update({ is_booked: true })
    .eq("id", parsed.data.slot_id)
    .eq("coach_id", service.coach_id)
    .eq("is_booked", false)
    .select()
    .maybeSingle();
  if (!slot) return { error: "Ce créneau vient d'être réservé. Choisissez-en un autre." };

  const { data: booking, error } = await admin
    .from("bookings")
    .insert({
      athlete_id: user.id,
      coach_id: service.coach_id,
      service_id: service.id,
      slot_id: slot.id,
      starts_at: slot.starts_at,
      ends_at: slot.ends_at,
      price_cents: service.price_cents,
      // TODO(pricing): platform commission per session, if any.
      platform_fee_cents: 0,
    })
    .select()
    .single();
  if (error || !booking) {
    await admin.from("availability_slots").update({ is_booked: false }).eq("id", slot.id);
    return { error: "La réservation a échoué. Réessayez dans un instant." };
  }

  await admin
    .from("booking_pins")
    .insert({ booking_id: booking.id, athlete_id: user.id, pin: generatePin() });

  const { data: coach } = await admin
    .from("coaches")
    .select("slug, display_name")
    .eq("id", service.coach_id)
    .single();
  const checkout = await createBookingCheckout({
    bookingId: booking.id,
    serviceTitle: service.title,
    coachName: coach?.display_name ?? "votre coach TrainIT",
    coachSlug: coach?.slug ?? "",
    amountCents: service.price_cents,
    email: user.email ?? undefined,
  });
  await admin
    .from("bookings")
    .update({ stripe_checkout_session_id: checkout.id })
    .eq("id", booking.id);

  redirect(checkout.url!);
}

const validateSchema = z.object({ booking_id: z.uuid(), pin: z.string() });

/**
 * Coach enters the PIN the athlete gives them at the end of the session.
 * A correct PIN completes the booking and releases the held funds.
 */
export async function validateSession(_: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireUser("coach");
  const parsed = validateSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: "Code invalide." };

  const pin = normalizePin(parsed.data.pin);
  if (!isWellFormedPin(pin)) return { error: "Le code fait 6 chiffres." };

  const admin = createAdminClient();
  const { data: booking } = await admin
    .from("bookings")
    .select("*")
    .eq("id", parsed.data.booking_id)
    .eq("coach_id", user.id)
    .maybeSingle();
  if (!booking) return { error: "Séance introuvable." };
  if (!canValidateSession(booking)) {
    return { error: "Cette séance ne peut pas encore être validée." };
  }
  if (booking.pin_attempts >= MAX_PIN_ATTEMPTS) {
    return { error: "Trop d'essais. Contactez le support TrainIT." };
  }

  const { data: stored } = await admin
    .from("booking_pins")
    .select("pin")
    .eq("booking_id", booking.id)
    .single();

  if (!stored || !pinsMatch(stored.pin, pin)) {
    await admin
      .from("bookings")
      .update({ pin_attempts: booking.pin_attempts + 1 })
      .eq("id", booking.id);
    const left = MAX_PIN_ATTEMPTS - booking.pin_attempts - 1;
    return { error: `Code incorrect. Il reste ${left} essai${left > 1 ? "s" : ""}.` };
  }

  const { data: coach } = await admin
    .from("coaches")
    .select("stripe_account_id")
    .eq("id", user.id)
    .single();
  if (!coach?.stripe_account_id || !booking.stripe_charge_id) {
    return { error: "Votre compte de paiement n'est pas encore activé." };
  }

  const transfer = await releaseToCoach({
    bookingId: booking.id,
    chargeId: booking.stripe_charge_id,
    coachAccountId: coach.stripe_account_id,
    amountCents: coachPayoutCents(booking),
  });

  await admin
    .from("bookings")
    .update({
      status: "completed",
      completed_at: new Date().toISOString(),
      stripe_transfer_id: transfer.id,
    })
    .eq("id", booking.id)
    .eq("status", "confirmed");

  return { message: "Séance validée. Le paiement est en route vers votre compte." };
}
