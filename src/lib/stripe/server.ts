import "server-only";
import Stripe from "stripe";
import { requireServerEnv, siteUrl } from "@/lib/env";
import { getPlan } from "@/lib/pricing";

let client: Stripe | null = null;

export function stripe(): Stripe {
  client ??= new Stripe(requireServerEnv("STRIPE_SECRET_KEY"), {
    appInfo: { name: "TrainIT" },
  });
  return client;
}

/** Creates the coach's Stripe Connect account that receives session payouts. */
export async function createCoachConnectAccount(params: {
  coachId: string;
  email: string;
}) {
  return stripe().accounts.create({
    country: "FR",
    email: params.email,
    controller: {
      fees: { payer: "application" },
      losses: { payments: "application" },
      stripe_dashboard: { type: "express" },
    },
    capabilities: { transfers: { requested: true } },
    metadata: { coach_id: params.coachId },
  });
}

/** Hosted onboarding link (identity, IBAN) for a coach's Connect account. */
export async function createOnboardingLink(accountId: string) {
  return stripe().accountLinks.create({
    account: accountId,
    type: "account_onboarding",
    refresh_url: `${siteUrl()}/espace-coach/paiements?refresh=1`,
    return_url: `${siteUrl()}/espace-coach/paiements?retour=1`,
  });
}

/** Monthly coach subscription checkout (Starter, Essentiel, Premium). */
export async function createSubscriptionCheckout(params: {
  coachId: string;
  planId: string;
  customerId?: string | null;
  email?: string;
}) {
  const plan = getPlan(params.planId);
  if (!plan) throw new Error(`Unknown plan: ${params.planId}`);

  return stripe().checkout.sessions.create({
    mode: "subscription",
    line_items: [{ price: requireServerEnv(plan.stripePriceEnv), quantity: 1 }],
    customer: params.customerId ?? undefined,
    customer_email: params.customerId ? undefined : params.email,
    client_reference_id: params.coachId,
    metadata: { kind: "coach_subscription", coach_id: params.coachId, plan: plan.id },
    subscription_data: {
      metadata: { coach_id: params.coachId, plan: plan.id },
    },
    locale: "fr",
    success_url: `${siteUrl()}/espace-coach/abonnement?succes=1`,
    cancel_url: `${siteUrl()}/espace-coach/abonnement`,
  });
}

/**
 * Session payment. Funds are charged to the platform and held until the
 * coach validates the session with the athlete's PIN (see releaseToCoach).
 */
export async function createBookingCheckout(params: {
  bookingId: string;
  serviceTitle: string;
  coachName: string;
  amountCents: number;
  email?: string;
  coachSlug: string;
  /** Set when the athlete buys a pack: the booking is its first session. */
  packPurchaseId?: string;
}) {
  const metadata: Record<string, string> = { kind: "booking", booking_id: params.bookingId };
  if (params.packPurchaseId) metadata.pack_purchase_id = params.packPurchaseId;
  return stripe().checkout.sessions.create({
    mode: "payment",
    // Unpaid checkouts expire after 30 minutes and free the slot (webhook).
    expires_at: Math.floor(Date.now() / 1000) + 30 * 60,
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "eur",
          unit_amount: params.amountCents,
          product_data: {
            name: params.serviceTitle,
            description: params.packPurchaseId
              ? `Pack avec ${params.coachName}, première séance comprise`
              : `Séance avec ${params.coachName}`,
          },
        },
      },
    ],
    customer_email: params.email,
    client_reference_id: params.bookingId,
    metadata,
    payment_intent_data: {
      transfer_group: `booking_${params.bookingId}`,
      metadata,
    },
    locale: "fr",
    success_url: `${siteUrl()}/reserver/confirmation?reservation=${params.bookingId}`,
    cancel_url: `${siteUrl()}/api/reservations/${params.bookingId}/abandon?coach=${encodeURIComponent(params.coachSlug)}`,
  });
}

/** Releases the held funds to the coach once the PIN is validated. */
export async function releaseToCoach(params: {
  bookingId: string;
  chargeId: string;
  coachAccountId: string;
  amountCents: number;
}) {
  return stripe().transfers.create(
    {
      amount: params.amountCents,
      currency: "eur",
      destination: params.coachAccountId,
      source_transaction: params.chargeId,
      transfer_group: `booking_${params.bookingId}`,
      metadata: { booking_id: params.bookingId },
    },
    { idempotencyKey: `release_${params.bookingId}` },
  );
}

/**
 * Refunds a booking. For a session booked with a pack, pass its share as
 * amountCents: only that part of the pack payment goes back to the athlete.
 */
export async function refundBooking(params: {
  bookingId: string;
  paymentIntentId: string;
  amountCents?: number;
}) {
  return stripe().refunds.create(
    {
      payment_intent: params.paymentIntentId,
      ...(params.amountCents ? { amount: params.amountCents } : {}),
      metadata: { booking_id: params.bookingId },
    },
    { idempotencyKey: `refund_${params.bookingId}` },
  );
}
