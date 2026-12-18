import { Logo } from "@/components/layout/logo";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col px-5 py-8 sm:px-10">
      <Logo />
      <div className="flex flex-1 flex-col items-center justify-center py-24 text-center">
        <p className="text-[13px] font-semibold tracking-[0.12em] text-muted uppercase">Erreur 404</p>
        <h1 className="mt-3 text-[36px] font-semibold">Cette page est introuvable.</h1>
        <p className="mt-3 text-body">Elle n&apos;existe pas ou a été déplacée.</p>
        <ButtonLink href="/" className="mt-8">
          Retour à l&apos;accueil
        </ButtonLink>
      </div>
    </main>
  );
}
