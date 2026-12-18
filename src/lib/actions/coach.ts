"use server";

import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import {
  createCoachConnectAccount,
  createOnboardingLink,
  createSubscriptionCheckout,
} from "@/lib/stripe/server";
import { createAdminClient } from "@/lib/supabase/server";

async function ensureCoachRow(userId: string) {
  const admin = createAdminClient();
  const { data: coach } = await admin.from("coaches").select("*").eq("id", userId).maybeSingle();
  if (coach) return coach;

  const { data: created, error } = await admin
    .from("coaches")
    .insert({ id: userId, slug: `coach-${userId.slice(0, 8)}` })
    .select()
    .single();
  if (error || !created) throw new Error("Could not create coach profile");
  return created;
}

/** Starts (or resumes) Stripe Connect onboarding for payouts. */
export async function startPayoutOnboarding() {
  const user = await requireUser("coach");
  const coach = await ensureCoachRow(user.id);

  let accountId = coach.stripe_account_id;
  if (!accountId) {
    const account = await createCoachConnectAccount({
      coachId: user.id,
      email: user.email ?? "",
    });
    accountId = account.id;
    await createAdminClient()
      .from("coaches")
      .update({ stripe_account_id: accountId })
      .eq("id", user.id);
  }

  const link = await createOnboardingLink(accountId);
  redirect(link.url);
}

/** Sends the coach to Stripe Checkout for the chosen monthly plan. */
export async function startSubscription(formData: FormData) {
  const user = await requireUser("coach");
  const coach = await ensureCoachRow(user.id);
  const planId = String(formData.get("plan") ?? "");

  const session = await createSubscriptionCheckout({
    coachId: user.id,
    planId,
    customerId: coach.stripe_customer_id,
    email: user.email ?? undefined,
  });
  redirect(session.url!);
}
