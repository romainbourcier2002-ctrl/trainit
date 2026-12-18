"use client";

import { useActionState } from "react";
import { FormStatus } from "@/components/form-status";
import { Button } from "@/components/ui/button";
import { inputClass } from "@/components/ui/field";
import { validateSession } from "@/lib/actions/booking";

export function ValidateSessionForm({ bookingId }: { bookingId: string }) {
  const [state, action, pending] = useActionState(validateSession, undefined);

  return (
    <form action={action} className="mt-4 space-y-3">
      <input type="hidden" name="booking_id" value={bookingId} />
      <div className="flex gap-2">
        <label className="sr-only" htmlFor={`pin-${bookingId}`}>
          Code du client
        </label>
        <input
          id={`pin-${bookingId}`}
          name="pin"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={7}
          placeholder="Code à 6 chiffres"
          className={`${inputClass} font-mono tracking-widest`}
          required
        />
        <Button type="submit" disabled={pending}>
          Valider
        </Button>
      </div>
      <FormStatus state={state} />
    </form>
  );
}
