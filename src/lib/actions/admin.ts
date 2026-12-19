"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireUser } from "@/lib/auth";
import { coachPayoutCents, needsAdminDecision } from "@/lib/booking/escrow";
import { refundBooking, releaseToCoach } from "@/lib/stripe/server";
import { createAdminClient } from "@/lib/supabase/server";

async function requireAdmin() {
  const user = await requireUser("admin");
  if (user.profile.role !== "admin") throw new Error("Admins only");
  return user;
}

const diplomaDecision = z.object({
  diploma_id: z.uuid(),
  decision: z.enum(["verified", "rejected"]),
  note: z.string().trim().max(300).optional(),
});

/** Accepts or rejects one diploma. Accepting one verifies the coach. */
export async function reviewDiploma(formData: FormData) {
  await requireAdmin();
  const parsed = diplomaDecision.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return;
  const db = createAdminClient();
  const { data: diploma } = await db
    .from("diplomas")
    .update({
      status: parsed.data.decision,
      reviewed_at: new Date().toISOString(),
      reviewer_note: parsed.data.note || null,
    })
    .eq("id", parsed.data.diploma_id)
    .select("coach_id")
    .single();

  if (diploma && parsed.data.decision === "verified") {
    await db
      .from("coaches")
      .update({
        verification_status: "verified",
        verified_at: new Date().toISOString(),
      })
      .eq("id", diploma.coach_id)
      .neq("verification_status", "verified");
  }
  revalidatePath("/admin", "layout");
}

const bookingDecision = z.object({
  booking_id: z.uuid(),
  decision: z.enum(["pay", "refund"]),
  note: z.string().trim().max(300).optional(),
});

/** No code entered 72 h after the session: pay the coach or refund the athlete. */
export async function decideBooking(formData: FormData) {
  await requireAdmin();
  const parsed = bookingDecision.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return;
  const db = createAdminClient();
  const { data: booking } = await db.from("bookings").select("*").eq("id", parsed.data.booking_id).maybeSingle();
  if (!booking || !needsAdminDecision(booking)) return;

  if (parsed.data.decision === "pay") {
    const { data: coach } = await db.from("coaches").select("stripe_account_id").eq("id", booking.coach_id).single();
    if (!coach?.stripe_account_id || !booking.stripe_charge_id) return;
    const transfer = await releaseToCoach({
      bookingId: booking.id,
      chargeId: booking.stripe_charge_id,
      coachAccountId: coach.stripe_account_id,
      amountCents: coachPayoutCents(booking),
    });
    await db
      .from("bookings")
      .update({
        status: "completed",
        completed_at: new Date().toISOString(),
        stripe_transfer_id: transfer.id,
        admin_note: parsed.data.note || "Payé par l'admin",
      })
      .eq("id", booking.id);
  } else {
    // A pack session is refunded for its share only, from the pack payment.
    const { data: purchase } = booking.pack_purchase_id
      ? await db
          .from("pack_purchases")
          .select("stripe_payment_intent_id")
          .eq("id", booking.pack_purchase_id)
          .maybeSingle()
      : { data: null };
    const paymentIntentId = purchase?.stripe_payment_intent_id ?? booking.stripe_payment_intent_id;
    if (!paymentIntentId) return;
    await refundBooking({
      bookingId: booking.id,
      paymentIntentId,
      amountCents: booking.pack_purchase_id ? booking.price_cents : undefined,
    });
    await db
      .from("bookings")
      .update({
        status: "refunded",
        cancelled_at: new Date().toISOString(),
        cancelled_by: "admin",
        admin_note: parsed.data.note || "Remboursé par l'admin",
      })
      .eq("id", booking.id);
  }
  revalidatePath("/admin", "layout");
}
