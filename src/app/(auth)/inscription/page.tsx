import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { SignUpForm } from "./sign-up-form";

export const metadata: Metadata = { title: "Créer un compte" };

export default function InscriptionPage({ searchParams }: PageProps<"/inscription">) {
  return (
    <>
      <h1 className="text-[32px] font-semibold">Créer un compte</h1>
      <p className="mt-2 text-body">Gratuit pour les sportifs.</p>
      <div className="mt-8">
        <Suspense fallback={<SignUpForm />}>
          <SignUpWithRole searchParams={searchParams} />
        </Suspense>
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

async function SignUpWithRole({ searchParams }: Pick<PageProps<"/inscription">, "searchParams">) {
  const { role } = await searchParams;
  return <SignUpForm defaultRole={role === "coach" ? "coach" : "athlete"} />;
}
