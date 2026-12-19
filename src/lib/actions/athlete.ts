"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireUser } from "@/lib/auth";
import { canAthleteCancel } from "@/lib/booking/escrow";
import { refundBooking } from "@/lib/stripe/server";
import { createAdminClient } from "@/lib/supabase/server";

export type ActionState = { error?: string; message?: string } | undefined;

const bookingIdSchema = z.object({ booking_id: z.uuid() });

/** Cancels a paid session before the coach's deadline and refunds it in full. */
export async function cancelBooking(_: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireUser("athlete");
  const parsed = bookingIdSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: "Réservation introuvable." };

  const db = createAdminClient();
  const { data: booking } = await db
    .from("bookings")
    .select("*")
    .eq("id", parsed.data.booking_id)
    .eq("athlete_id", user.id)
    .maybeSingle();
  if (!booking) return { error: "Réservation introuvable." };

  const { data: coach } = await db.from("coaches").select("cancellation_hours").eq("id", booking.coach_id).single();
  const hours = coach?.cancellation_hours ?? 24;
  if (!canAthleteCancel(booking, hours)) {
    return {
      error: `L'annulation en ligne n'est possible que jusqu'à ${hours} h avant la séance.`,
    };
  }
  if (booking.pack_purchase_id) {
    // Pack session: nothing to refund, the session goes back on the pack.
    await db
      .from("bookings")
      .update({
        status: "cancelled",
        cancelled_at: new Date().toISOString(),
        cancelled_by: "athlete",
      })
      .eq("id", booking.id)
      .eq("status", "confirmed");
    if (booking.slot_id) {
      await db.from("availability_slots").update({ is_booked: false }).eq("id", booking.slot_id);
    }
    revalidatePath("/espace-sportif");
    return {
      message: "Séance annulée. Elle est de nouveau disponible sur votre pack.",
    };
  }
  if (!booking.stripe_payment_intent_id) return { error: "Paiement introuvable. Contactez le support." };

  await refundBooking({
    bookingId: booking.id,
    paymentIntentId: booking.stripe_payment_intent_id,
  });
  await db
    .from("bookings")
    .update({
      status: "refunded",
      cancelled_at: new Date().toISOString(),
      cancelled_by: "athlete",
    })
    .eq("id", booking.id)
    .eq("status", "confirmed");
  if (booking.slot_id) {
    await db.from("availability_slots").update({ is_booked: false }).eq("id", booking.slot_id);
  }

  revalidatePath("/espace-sportif");
  return {
    message: "Séance annulée. Le remboursement arrive sous 5 à 10 jours sur votre carte.",
  };
}

const rating = z.coerce.number().int().min(1, "Notez chaque critère.").max(5);
const reviewSchema = z.object({
  booking_id: z.uuid(),
  rating_pedagogy: rating,
  rating_punctuality: rating,
  rating_listening: rating,
  rating_results: rating,
  comment: z.string().trim().max(1500).optional(),
});

/** One review per session validated by code. */
export async function submitReview(_: ActionState, formData: FormData): Promise<ActionState> {
  const user = await requireUser("athlete");
  const parsed = reviewSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Avis incomplet." };

  const db = createAdminClient();
  const { data: booking } = await db
    .from("bookings")
    .select("id, coach_id, status, service_id, pack_purchase_id")
    .eq("id", parsed.data.booking_id)
    .eq("athlete_id", user.id)
    .maybeSingle();
  if (!booking || booking.status !== "completed") {
    return {
      error: "Vous pourrez donner votre avis une fois la séance validée.",
    };
  }

  const author = [user.profile.first_name, user.profile.last_name ? `${user.profile.last_name[0]}.` : null]
    .filter(Boolean)
    .join(" ");
  const [{ data: service }, { data: pack }] = await Promise.all([
    db.from("services").select("title").eq("id", booking.service_id).maybeSingle(),
    booking.pack_purchase_id
      ? db.from("pack_purchases").select("title").eq("id", booking.pack_purchase_id).maybeSingle()
      : Promise.resolve({ data: null }),
  ]);
  const { error } = await db.from("reviews").insert({
    ...parsed.data,
    comment: parsed.data.comment || null,
    coach_id: booking.coach_id,
    athlete_id: user.id,
    author_name: author || "Sportif TrainIT",
    service_title: pack?.title ?? service?.title ?? null,
  });
  if (error?.code === "23505") return { error: "Vous avez déjà donné votre avis sur cette séance." };
  if (error) return { error: "L'avis n'a pas pu être enregistré. Réessayez." };

  revalidatePath(`/espace-sportif/reservations/${booking.id}`);
  return { message: "Merci, votre avis est publié." };
}
