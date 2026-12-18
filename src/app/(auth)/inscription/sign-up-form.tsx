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
        <legend className="text-sm font-medium">Vous êtes</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {(
            [
              { value: "athlete", label: "Sportif", hint: "Je cherche un coach" },
              { value: "coach", label: "Coach", hint: "Je propose des séances" },
            ] as const
          ).map((option) => (
            <label
              key={option.value}
              className={cn(
                "flex cursor-pointer flex-col gap-0.5 rounded-[8px] border p-4 text-left transition-colors",
                role === option.value
                  ? "border-ink bg-linen"
                  : "border-line-strong hover:border-ink",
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
              <span className="font-semibold">{option.label}</span>
              <span className="text-[13px] text-muted">
                {option.hint}
              </span>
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
      <p className="text-center text-[13px] text-muted">
        En créant un compte, vous acceptez les{" "}
        <a href="/cgu" className="underline">
          conditions générales
        </a>
        .
      </p>
    </form>
  );
}
