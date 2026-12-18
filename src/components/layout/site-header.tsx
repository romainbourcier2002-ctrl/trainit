import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Logo } from "./logo";

const NAV = [
  { href: "/coachs", label: "Trouver un coach" },
  { href: "/devenir-coach", label: "Devenir coach" },
  { href: "/tarifs", label: "Tarifs" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-white/85 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Navigation principale" className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted hover:bg-brand-50 hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ButtonLink href="/connexion" variant="ghost" className="hidden sm:inline-flex">
            Se connecter
          </ButtonLink>
          <ButtonLink href="/inscription">Créer un compte</ButtonLink>
        </div>
      </Container>
    </header>
  );
}
