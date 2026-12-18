import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { SignInForm } from "./sign-in-form";

export const metadata: Metadata = { title: "Connexion" };

export default function ConnexionPage({ searchParams }: PageProps<"/connexion">) {
  return (
    <>
      <h1 className="text-[32px] font-semibold">Se connecter</h1>
      <p className="mt-2 text-body">Accédez à votre espace TrainIT.</p>
      <div className="mt-8">
        <Suspense fallback={<SignInForm />}>
          <SignInWithRedirect searchParams={searchParams} />
        </Suspense>
      </div>
      <p className="mt-6 text-center text-sm text-muted">
        Pas encore de compte ?{" "}
        <Link href="/inscription" className="font-semibold text-ink underline underline-offset-4">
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
