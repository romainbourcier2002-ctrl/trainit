"use client";

import Link from "next/link";
import { useActionState } from "react";
import { FormStatus } from "@/components/form-status";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { signUp } from "../actions";

/**
 * One screen, no role picker: athletes sign up here or inside the booking
 * flow, coaches through « Vous êtes coach ? ».
 */
export function SignUpForm({
  role = "athlete",
  suite,
  submitLabel = "Créer mon compte",
}: {
  role?: "athlete" | "coach";
  suite?: string;
  submitLabel?: string;
}) {
  const [state, action, pending] = useActionState(signUp, undefined);

  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="role" value={role} />
      {suite ? <input type="hidden" name="suite" value={suite} /> : null}
      <div className="grid grid-cols-2 gap-3">
        <Field label="Prénom" name="first_name" autoComplete="given-name" required />
        <Field label="Nom" name="last_name" autoComplete="family-name" required />
      </div>
      <Field label="E-mail" name="email" type="email" autoComplete="email" required />
      <Field
        label="Téléphone"
        name="phone"
        type="tel"
        autoComplete="tel"
        hint={role === "athlete" ? "Pour que votre coach puisse vous joindre le jour de la séance." : undefined}
      />
      <Field
        label="Mot de passe"
        name="password"
        type="password"
        autoComplete="new-password"
        minLength={8}
        hint="8 caractères minimum."
        required
      />
      <label className="flex items-start gap-3 text-sm text-body">
        <input type="checkbox" name="cgu" required className="mt-0.5 size-4 accent-[#17804f]" />
        <span>
          J&apos;accepte les{" "}
          <Link href="/cgu" className="underline">
            conditions générales d&apos;utilisation
          </Link>{" "}
          et la{" "}
          <Link href="/confidentialite" className="underline">
            politique de confidentialité
          </Link>
          .
        </span>
      </label>
      <FormStatus state={state} />
      <Button type="submit" size="lg" className="w-full" disabled={pending}>
        {pending ? "Création…" : submitLabel}
      </Button>
    </form>
  );
}
