import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { SignUpForm } from "./sign-up-form";

export const metadata: Metadata = { title: "Créer un compte" };

export default function InscriptionPage({ searchParams }: PageProps<"/inscription">) {
  return (
    <>
      <h1 className="text-2xl font-bold tracking-tight">Créer un compte</h1>
      <p className="mt-2 text-sm text-muted">Gratuit pour les sportifs.</p>
      <div className="mt-8">
        <Suspense fallback={<SignUpForm />}>
          <SignUpWithRole searchParams={searchParams} />
        </Suspense>
      </div>
      <p className="mt-6 text-center text-sm text-muted">
        Déjà inscrit ?{" "}
        <Link href="/connexion" className="font-semibold text-brand-700 hover:underline">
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
