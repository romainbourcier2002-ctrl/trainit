"use client";

import { useActionState, useState } from "react";
import { FormStatus } from "@/components/form-status";
import { Button } from "@/components/ui/button";
import { cancelBooking, submitReview } from "@/lib/actions/athlete";
import { cn } from "@/lib/cn";

export function CancelForm({ bookingId }: { bookingId: string }) {
  const [state, action, pending] = useActionState(cancelBooking, undefined);
  return (
    <form action={action} className="space-y-3">
      <input type="hidden" name="booking_id" value={bookingId} />
      <FormStatus state={state} />
      {state?.message ? null : (
        <Button type="submit" variant="outline" disabled={pending}>
          {pending ? "Annulation…" : "Annuler et être remboursé"}
        </Button>
      )}
    </form>
  );
}

const CRITERIA = [
  { name: "rating_pedagogy", label: "Pédagogie" },
  { name: "rating_punctuality", label: "Ponctualité" },
  { name: "rating_listening", label: "Écoute" },
  { name: "rating_results", label: "Résultats" },
] as const;

export function ReviewForm({ bookingId }: { bookingId: string }) {
  const [state, action, pending] = useActionState(submitReview, undefined);
  const [values, setValues] = useState<Record<string, number>>({});

  if (state?.message) return <FormStatus state={state} />;

  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="booking_id" value={bookingId} />
      <div className="grid gap-3">
        {CRITERIA.map((criterion) => (
          <fieldset key={criterion.name} className="flex items-center gap-4">
            <legend className="sr-only">{criterion.label}</legend>
            <span className="w-28 text-[15px]">{criterion.label}</span>
            <div className="flex gap-1.5">
              {[1, 2, 3, 4, 5].map((note) => (
                <label
                  key={note}
                  className={cn(
                    "grid size-9 cursor-pointer place-items-center rounded-[8px] border text-sm font-semibold transition-colors",
                    (values[criterion.name] ?? 0) >= note
                      ? "border-ink bg-ink text-white"
                      : "border-line-strong text-body hover:border-ink",
                  )}
                >
                  <input
                    type="radio"
                    name={criterion.name}
                    value={note}
                    required
                    className="sr-only"
                    onChange={() => setValues((current) => ({ ...current, [criterion.name]: note }))}
                  />
                  {note}
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <label className="block space-y-1.5">
        <span className="text-sm font-medium">Votre commentaire (facultatif)</span>
        <textarea
          name="comment"
          rows={4}
          maxLength={1500}
          className="w-full rounded-[8px] border border-line-strong px-4 py-3 text-[15px] focus:border-ink focus:outline-none"
        />
      </label>
      <FormStatus state={state} />
      <Button type="submit" disabled={pending}>
        {pending ? "Envoi…" : "Publier mon avis"}
      </Button>
    </form>
  );
}
