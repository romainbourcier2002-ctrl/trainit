import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { SignUpForm } from "./sign-up-form";

export const metadata: Metadata = { title: "Créer un compte" };

export default function InscriptionPage({ searchParams }: PageProps<"/inscription">) {
  return (
    <>
      <h1 className="font-display text-4xl font-extrabold">Crée ton compte</h1>
      <p className="mt-2 text-muted">Gratuit pour les sportifs. Ça prend 30 secondes.</p>
      <div className="mt-8">
        <Suspense fallback={<SignUpForm />}>
          <SignUpWithRole searchParams={searchParams} />
        </Suspense>
      </div>
      <p className="mt-6 text-center text-sm text-muted">
        Déjà inscrit ?{" "}
        <Link href="/connexion" className="font-semibold text-ink underline decoration-lime decoration-2 underline-offset-4">
          Se connecter
        </Link>
      </p>
    </>
  );
}

async function SignUpWithRole({ searchParams }: Pick<PageProps<"/inscription">, "searchParams">) {
  const { role } = await searchParams;
  return <SignUpForm defaultRole={role === "coach" ? "coach" : "athlete"} />;
}
