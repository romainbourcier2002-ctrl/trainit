"use client";

import { useActionState, useState } from "react";
import { FormStatus } from "@/components/form-status";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { cn } from "@/lib/cn";
import { signUp } from "../actions";

type Role = "athlete" | "coach";

export function SignUpForm({ defaultRole = "athlete" }: { defaultRole?: Role }) {
  const [state, action, pending] = useActionState(signUp, undefined);
  const [role, setRole] = useState<Role>(defaultRole);

  return (
    <form action={action} className="space-y-4">
      <fieldset>
        <legend className="text-sm font-medium">Je suis</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {(
            [
              { value: "athlete", label: "Sportif" },
              { value: "coach", label: "Coach" },
            ] as const
          ).map((option) => (
            <label
              key={option.value}
              className={cn(
                "flex h-11 cursor-pointer items-center justify-center rounded-xl border text-sm font-semibold",
                role === option.value
                  ? "border-brand-600 bg-brand-50 text-brand-800"
                  : "border-line text-muted hover:border-brand-300",
              )}
            >
              <input
                type="radio"
                name="role"
                value={option.value}
                checked={role === option.value}
                onChange={() => setRole(option.value)}
                className="sr-only"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Prénom" name="first_name" autoComplete="given-name" required />
        <Field label="Nom" name="last_name" autoComplete="family-name" required />
      </div>
      <Field label="E-mail" name="email" type="email" autoComplete="email" required />
      <Field
        label="Mot de passe"
        name="password"
        type="password"
        autoComplete="new-password"
        minLength={8}
        hint="8 caractères minimum."
        required
      />
      <FormStatus state={state} />
      <Button type="submit" size="lg" className="w-full" disabled={pending}>
        {pending ? "Création…" : "Créer mon compte"}
      </Button>
      <p className="text-center text-xs text-muted">
        En créant un compte, vous acceptez les{" "}
        <a href="/cgu" className="underline">
          conditions générales
        </a>
        .
      </p>
    </form>
  );
}
