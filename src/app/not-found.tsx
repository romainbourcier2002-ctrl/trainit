import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="grid flex-1 place-items-center px-6 py-24 text-center">
      <div>
        <p className="text-sm font-semibold text-brand-600">Erreur 404</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">Page introuvable</h1>
        <p className="mt-3 text-muted">Cette page n&apos;existe pas ou a été déplacée.</p>
        <ButtonLink href="/" className="mt-8">
          Retour à l&apos;accueil
        </ButtonLink>
      </div>
    </main>
  );
}
