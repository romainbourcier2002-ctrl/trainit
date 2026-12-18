import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { SignInForm } from "./sign-in-form";

export const metadata: Metadata = { title: "Connexion" };

export default function ConnexionPage({ searchParams }: PageProps<"/connexion">) {
  return (
    <>
      <h1 className="text-2xl font-bold tracking-tight">Bon retour sur TrainIT</h1>
      <p className="mt-2 text-sm text-muted">Connectez-vous à votre espace.</p>
      <div className="mt-8">
        <Suspense fallback={<SignInForm />}>
          <SignInWithRedirect searchParams={searchParams} />
        </Suspense>
      </div>
      <p className="mt-6 text-center text-sm text-muted">
        Pas encore de compte ?{" "}
        <Link href="/inscription" className="font-semibold text-brand-700 hover:underline">
          Créer un compte
        </Link>
      </p>
    </>
  );
}

async function SignInWithRedirect({ searchParams }: Pick<PageProps<"/connexion">, "searchParams">) {
  const { suite } = await searchParams;
  return <SignInForm suite={typeof suite === "string" ? suite : undefined} />;
}
