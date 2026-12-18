import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex flex-1 p-3">
      <div className="grain flex flex-1 flex-col items-center justify-center rounded-5xl bg-ink px-6 py-24 text-center text-white">
        <Logo tone="light" />
        <p className="mt-12 font-display text-[clamp(6rem,20vw,14rem)] leading-none font-extrabold text-lime">404</p>
        <h1 className="mt-4 font-display text-3xl font-bold">Cette page a sauté sa séance.</h1>
        <p className="mt-3 text-white/60">Elle n&apos;existe pas ou a été déplacée.</p>
        <ButtonLink href="/" variant="lime" size="lg" className="mt-10">
          <ArrowLeft className="size-4" /> Retour à l&apos;accueil
        </ButtonLink>
      </div>
    </main>
  );
}
