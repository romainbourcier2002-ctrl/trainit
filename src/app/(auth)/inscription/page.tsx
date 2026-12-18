import type { Metadata } from "next";
import Link from "next/link";
import { SignUpForm } from "./sign-up-form";

export const metadata: Metadata = { title: "Créer un compte sportif" };

export default function InscriptionPage() {
  return (
    <>
      <h1 className="text-[32px] font-semibold">Créer votre compte</h1>
      <p className="mt-2 text-body">Gratuit pour les sportifs. Vous pourrez réserver en quelques clics.</p>
      <div className="mt-8">
        <SignUpForm />
      </div>
      <p className="mt-6 text-center text-sm text-muted">
        Déjà inscrit ?{" "}
        <Link href="/connexion" className="font-semibold text-ink underline underline-offset-4">
          Se connecter
        </Link>
      </p>
      <p className="mt-2 text-center text-sm text-muted">
        Vous êtes coach ?{" "}
        <Link href="/devenir-coach/inscription" className="font-semibold text-ink underline underline-offset-4">
          Créer un compte coach
        </Link>
      </p>
    </>
  );
}
