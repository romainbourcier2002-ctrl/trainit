"use client";

import { Lock } from "lucide-react";
import { useActionState } from "react";
import { FormStatus } from "@/components/form-status";
import { Button } from "@/components/ui/button";
import { createBooking } from "@/lib/actions/booking";

export function PayForm({
  serviceId,
  packId,
  packPurchaseId,
  slotId,
  label,
  disabledReason,
}: {
  serviceId?: string;
  packId?: string;
  packPurchaseId?: string;
  slotId?: string;
  label: string;
  disabledReason?: string;
}) {
  const [state, action, pending] = useActionState(createBooking, undefined);
  const disabled = Boolean(disabledReason) || !serviceId || !slotId || pending;

  return (
    <form action={action} className="space-y-4">
      {packPurchaseId ? (
        <input type="hidden" name="pack_purchase_id" value={packPurchaseId} />
      ) : packId ? (
        <input type="hidden" name="pack_id" value={packId} />
      ) : (
        <input type="hidden" name="service_id" value={serviceId ?? ""} />
      )}
      <input type="hidden" name="slot_id" value={slotId ?? ""} />
      <FormStatus state={state} />
      <Button type="submit" size="lg" className="w-full" disabled={disabled}>
        <Lock className="size-4" strokeWidth={2} aria-hidden />
        {pending ? (packPurchaseId ? "Réservation…" : "Redirection vers le paiement…") : label}
      </Button>
      {disabledReason ? <p className="text-center text-sm text-muted">{disabledReason}</p> : null}
    </form>
  );
}
