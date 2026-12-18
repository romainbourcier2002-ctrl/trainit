import type { Metadata } from "next";
import Link from "next/link";
import { SignUpForm } from "@/app/(auth)/inscription/sign-up-form";

export const metadata: Metadata = { title: "Créer un compte coach" };

const NEXT_STEPS = [
  "Complétez votre profil et vos prestations",
  "Ouvrez vos créneaux",
  "Envoyez vos diplômes, nous les vérifions",
  "Activez vos paiements et choisissez votre formule",
];

export default function CoachSignUpPage() {
  return (
    <>
      <h1 className="text-[32px] font-semibold">Créer votre compte coach</h1>
      <p className="mt-2 text-body">Une minute pour commencer. Le reste se fait à votre rythme depuis votre espace.</p>
      <div className="mt-8">
        <SignUpForm role="coach" submitLabel="Créer mon compte coach" />
      </div>
      <div className="mt-8 rounded-[12px] border border-line p-5">
        <p className="text-sm font-semibold">Ensuite, dans votre espace coach</p>
        <ol className="mt-3 grid gap-2 text-sm text-body">
          {NEXT_STEPS.map((step, index) => (
            <li key={step} className="flex gap-3">
              <span className="grid size-5 shrink-0 place-items-center rounded-full border border-line-strong text-xs font-semibold">
                {index + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>
      <p className="mt-6 text-center text-sm text-muted">
        Déjà inscrit ?{" "}
        <Link href="/connexion" className="font-semibold text-ink underline underline-offset-4">
          Se connecter
        </Link>
      </p>
    </>
  );
}
