"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { requireUser } from "@/lib/auth";
import { canValidateSession, coachPayoutCents } from "@/lib/booking/escrow";
import { canUsePack, nextSessionShareCents } from "@/lib/booking/packs";
import { generatePin, isWellFormedPin, MAX_PIN_ATTEMPTS, normalizePin, pinsMatch } from "@/lib/booking/pin";
import { createBookingCheckout, releaseToCoach } from "@/lib/stripe/server";
import { createAdminClient, createClient } from "@/lib/supabase/server";

export type ActionState = { error?: string; message?: string } | undefined;

const createBookingSchema = z.object({
  service_id: z.uuid().optional(),
  /** Buying a pack: this slot is its first session. */
  pack_id: z.uuid().optional(),
  /** Booking a session with a pack already paid. */
  pack_purchase_id: z.uuid().optional(),
  slot_id: z.uuid(),
});

type Admin = ReturnType<typeof createAdminClient>;

/** Claims the slot atomically so two athletes can't book it at once. */
async function claimSlot(admin: Admin, slotId: string, coachId: string) {
  const { data } = await admin
    .from("availability_slots")
    .update({ is_booked: true })
    .eq("id", slotId)
    .eq("coach_id", coachId)
    .eq("is_booked", false)
    .select()
    .maybeSingle();
  return data;
}

const freeSlot = (admin: Admin, slotId: string) =>
  admin.from("availability_slots").update({ is_booked: false }).eq("id", slotId);

/**
 * Athlete books a slot: creates the booking and its PIN, then sends the
 * athlete to Stripe Checkout. Prices are always read from the database.
 * With a pack already paid, the session is confirmed at once, without
 * payment.
 */
export async function createBooking(_: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireUser("athlete");
  const parsed = createBookingSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: "Choisissez une séance et un créneau." };
  if (parsed.data.pack_purchase_id) return bookWithPack(user.id, parsed.data.pack_purchase_id, parsed.data.slot_id);

  const supabase = await createClient();
  const { data: pack } = parsed.data.pack_id
    ? await supabase.from("packs").select("*").eq("id", parsed.data.pack_id).eq("is_active", true).maybeSingle()
    : { data: null };
  if (parsed.data.pack_id && !pack) return { error: "Ce pack n'est plus proposé." };
  const serviceId = pack?.service_id ?? parsed.data.service_id;
  if (!serviceId) return { error: "Choisissez une séance et un créneau." };

  const { data: service } = await supabase
    .from("services")
    .select("*")
    .eq("id", serviceId)
    .eq("is_active", true)
    .maybeSingle();
  if (!service || (pack && pack.coach_id !== service.coach_id)) {
    return { error: "Cette séance n'est plus disponible." };
  }

  const admin = createAdminClient();
  const slot = await claimSlot(admin, parsed.data.slot_id, service.coach_id);
  if (!slot)
    return {
      error: "Ce créneau vient d'être réservé. Choisissez-en un autre.",
    };

  let purchaseId: string | undefined;
  if (pack) {
    const { data: purchase } = await admin
      .from("pack_purchases")
      .insert({
        athlete_id: user.id,
        coach_id: pack.coach_id,
        pack_id: pack.id,
        service_id: service.id,
        title: pack.title,
        session_count: pack.session_count,
        price_cents: pack.price_cents,
        validity_months: pack.validity_months,
      })
      .select()
      .single();
    if (!purchase) {
      await freeSlot(admin, slot.id);
      return { error: "La réservation a échoué. Réessayez dans un instant." };
    }
    purchaseId = purchase.id;
  }

  const { data: booking, error } = await admin
    .from("bookings")
    .insert({
      athlete_id: user.id,
      coach_id: service.coach_id,
      service_id: service.id,
      slot_id: slot.id,
      starts_at: slot.starts_at,
      ends_at: slot.ends_at,
      price_cents: pack ? nextSessionShareCents(pack, []) : service.price_cents,
      pack_purchase_id: purchaseId ?? null,
      // TODO(pricing): platform commission per session, if any.
      platform_fee_cents: 0,
    })
    .select()
    .single();
  if (error || !booking) {
    await freeSlot(admin, slot.id);
    if (purchaseId) await admin.from("pack_purchases").update({ status: "cancelled" }).eq("id", purchaseId);
    return { error: "La réservation a échoué. Réessayez dans un instant." };
  }

  await admin.from("booking_pins").insert({
    booking_id: booking.id,
    athlete_id: user.id,
    pin: generatePin(),
  });

  const { data: coach } = await admin.from("coaches").select("slug, display_name").eq("id", service.coach_id).single();
  const checkout = await createBookingCheckout({
    bookingId: booking.id,
    serviceTitle: pack?.title ?? service.title,
    coachName: coach?.display_name ?? "votre coach TrainIT",
    coachSlug: coach?.slug ?? "",
    amountCents: pack?.price_cents ?? service.price_cents,
    email: user.email ?? undefined,
    packPurchaseId: purchaseId,
  });
  await admin.from("bookings").update({ stripe_checkout_session_id: checkout.id }).eq("id", booking.id);
  if (purchaseId) {
    await admin.from("pack_purchases").update({ stripe_checkout_session_id: checkout.id }).eq("id", purchaseId);
  }

  redirect(checkout.url!);
}

/** One more session of a pack already paid: confirmed at once, no payment. */
async function bookWithPack(athleteId: string, purchaseId: string, slotId: string): Promise<ActionState> {
  const admin = createAdminClient();
  const { data: purchase } = await admin
    .from("pack_purchases")
    .select("*")
    .eq("id", purchaseId)
    .eq("athlete_id", athleteId)
    .maybeSingle();
  if (!purchase) return { error: "Pack introuvable." };

  const { data: used } = await admin.from("bookings").select("status, price_cents").eq("pack_purchase_id", purchase.id);
  if (!canUsePack(purchase, used ?? [])) {
    return { error: "Ce pack n'a plus de séance disponible ou a expiré." };
  }

  const slot = await claimSlot(admin, slotId, purchase.coach_id);
  if (!slot)
    return {
      error: "Ce créneau vient d'être réservé. Choisissez-en un autre.",
    };

  const { data: booking, error } = await admin
    .from("bookings")
    .insert({
      athlete_id: athleteId,
      coach_id: purchase.coach_id,
      service_id: purchase.service_id,
      slot_id: slot.id,
      starts_at: slot.starts_at,
      ends_at: slot.ends_at,
      status: "confirmed",
      price_cents: nextSessionShareCents(purchase, used ?? []),
      platform_fee_cents: 0,
      pack_purchase_id: purchase.id,
      // The coach is paid from the pack's charge, as for a single session.
      stripe_charge_id: purchase.stripe_charge_id,
    })
    .select()
    .single();
  if (error || !booking) {
    await freeSlot(admin, slot.id);
    return { error: "La réservation a échoué. Réessayez dans un instant." };
  }

  await admin.from("booking_pins").insert({
    booking_id: booking.id,
    athlete_id: athleteId,
    pin: generatePin(),
  });
  redirect(`/reserver/confirmation?reservation=${booking.id}`);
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

  const { data: stored } = await admin.from("booking_pins").select("pin").eq("booking_id", booking.id).single();

  if (!stored || !pinsMatch(stored.pin, pin)) {
    await admin
      .from("bookings")
      .update({ pin_attempts: booking.pin_attempts + 1 })
      .eq("id", booking.id);
    const left = MAX_PIN_ATTEMPTS - booking.pin_attempts - 1;
    return {
      error: `Code incorrect. Il reste ${left} essai${left > 1 ? "s" : ""}.`,
    };
  }

  const { data: coach } = await admin.from("coaches").select("stripe_account_id").eq("id", user.id).single();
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

  return {
    message: "Séance validée. Le paiement est en route vers votre compte.",
  };
}
