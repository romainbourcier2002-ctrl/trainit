import { packExpiry } from "@/lib/booking/packs";
import { releasePendingBooking } from "@/lib/booking/release";
import type Stripe from "stripe";
import { requireServerEnv } from "@/lib/env";
import { stripe } from "@/lib/stripe/server";
import { createAdminClient } from "@/lib/supabase/server";
import type { SubscriptionStatus } from "@/lib/supabase/types";

export async function POST(request: Request) {
  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return new Response("Missing signature", { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = await stripe().webhooks.constructEventAsync(
      await request.text(),
      signature,
      requireServerEnv("STRIPE_WEBHOOK_SECRET"),
    );
  } catch {
    return new Response("Invalid signature", { status: 400 });
  }

  const db = createAdminClient();

  // Idempotency: Stripe may deliver the same event more than once.
  const { error: dupError } = await db.from("stripe_events").insert({ id: event.id, type: event.type });
  if (dupError) {
    if (dupError.code === "23505") return Response.json({ received: true });
    return new Response("Database error", { status: 500 });
  }

  try {
    await handleEvent(db, event);
  } catch (error) {
    // Let Stripe retry: forget the event so the retry is processed.
    await db.from("stripe_events").delete().eq("id", event.id);
    console.error("Stripe webhook failed", event.type, error);
    return new Response("Handler error", { status: 500 });
  }

  return Response.json({ received: true });
}

type Db = ReturnType<typeof createAdminClient>;

async function handleEvent(db: Db, event: Stripe.Event) {
  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object;
      if (session.metadata?.kind === "booking") {
        await confirmBooking(db, session);
      } else if (session.metadata?.kind === "coach_subscription") {
        await db
          .from("coaches")
          .update({
            stripe_customer_id: asId(session.customer),
            stripe_subscription_id: asId(session.subscription),
          })
          .eq("id", session.metadata.coach_id);
      }
      break;
    }

    case "checkout.session.expired": {
      // The athlete never paid: free the slot for someone else.
      const session = event.data.object;
      if (session.metadata?.kind === "booking" && session.metadata.booking_id) {
        await releasePendingBooking(db, session.metadata.booking_id);
      }
      break;
    }

    case "customer.subscription.created":
    case "customer.subscription.updated":
    case "customer.subscription.deleted": {
      const subscription = event.data.object;
      const coachId = subscription.metadata?.coach_id;
      if (!coachId) break;
      const plan = subscription.metadata?.plan;
      await db
        .from("coaches")
        .update({
          stripe_subscription_id: subscription.id,
          subscription_status: toSubscriptionStatus(subscription.status),
          ...(plan === "starter" || plan === "essentiel" || plan === "premium" ? { subscription_plan: plan } : {}),
        })
        .eq("id", coachId);
      break;
    }

    case "account.updated": {
      const account = event.data.object;
      await db
        .from("coaches")
        .update({
          stripe_charges_enabled: account.capabilities?.transfers === "active",
        })
        .eq("stripe_account_id", account.id);
      break;
    }

    case "charge.refunded": {
      const charge = event.data.object;
      const paymentIntentId = asId(charge.payment_intent);
      // Only a full refund ends the booking. Partial refunds are pack
      // sessions, already marked refunded by the server code that made them.
      if (paymentIntentId && charge.refunded) {
        await db
          .from("bookings")
          .update({ status: "refunded" })
          .eq("stripe_payment_intent_id", paymentIntentId)
          .in("status", ["confirmed", "disputed"]);
        await db.from("pack_purchases").update({ status: "refunded" }).eq("stripe_payment_intent_id", paymentIntentId);
      }
      break;
    }

    default:
      break;
  }
}

async function confirmBooking(db: Db, session: Stripe.Checkout.Session) {
  const bookingId = session.metadata?.booking_id;
  const paymentIntentId = asId(session.payment_intent);
  if (!bookingId || !paymentIntentId || session.payment_status !== "paid") return;

  const paymentIntent = await stripe().paymentIntents.retrieve(paymentIntentId);
  const chargeId = asId(paymentIntent.latest_charge);

  const purchaseId = session.metadata?.pack_purchase_id;
  if (purchaseId) {
    const { data: purchase } = await db
      .from("pack_purchases")
      .select("validity_months")
      .eq("id", purchaseId)
      .maybeSingle();
    await db
      .from("pack_purchases")
      .update({
        status: "paid",
        expires_at: packExpiry(new Date(), purchase?.validity_months ?? 6).toISOString(),
        stripe_checkout_session_id: session.id,
        stripe_payment_intent_id: paymentIntentId,
        stripe_charge_id: chargeId,
      })
      .eq("id", purchaseId)
      .eq("status", "pending_payment");
  }

  await db
    .from("bookings")
    .update({
      status: "confirmed",
      stripe_checkout_session_id: session.id,
      stripe_payment_intent_id: paymentIntentId,
      stripe_charge_id: chargeId,
    })
    .eq("id", bookingId)
    .eq("status", "pending_payment");
}

function asId(value: string | { id: string } | null | undefined): string | null {
  if (!value) return null;
  return typeof value === "string" ? value : value.id;
}

const KNOWN_STATUSES: SubscriptionStatus[] = ["trialing", "active", "past_due", "canceled", "unpaid"];

function toSubscriptionStatus(status: string): SubscriptionStatus {
  return (KNOWN_STATUSES as string[]).includes(status) ? (status as SubscriptionStatus) : "none";
}
