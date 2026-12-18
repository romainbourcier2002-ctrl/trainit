import { Menu } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Logo } from "./logo";

const NAV = [
  { href: "/coachs", label: "Trouver un coach" },
  { href: "/#fonctionnement", label: "Comment ça marche" },
  { href: "/tarifs", label: "Tarifs" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur">
      <Container className="flex h-[72px] items-center justify-between gap-6">
        <div className="flex items-center gap-10">
          <Logo />
          <nav aria-label="Navigation principale" className="hidden items-center gap-7 lg:flex">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className="text-[15px] text-body transition-colors hover:text-ink">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-5">
          <Link
            href="/devenir-coach"
            className="hidden text-[15px] font-medium text-ink underline-offset-4 hover:underline md:inline"
          >
            Vous êtes coach ?
          </Link>
          <ButtonLink href="/connexion" variant="outline" size="sm">
            Se connecter
          </ButtonLink>
          <details className="group relative lg:hidden">
            <summary
              aria-label="Menu"
              className="grid size-10 cursor-pointer list-none place-items-center rounded-[8px] hover:bg-linen [&::-webkit-details-marker]:hidden"
            >
              <Menu className="size-5" strokeWidth={1.5} />
            </summary>
            <nav className="absolute top-12 right-0 w-64 rounded-[12px] border border-line bg-white p-2 shadow-[0_8px_24px_rgb(0_0_0/0.08)]">
              {[...NAV, { href: "/devenir-coach", label: "Vous êtes coach ?" }, { href: "/inscription", label: "Créer un compte" }].map(
                (item) => (
                  <Link key={item.href} href={item.href} className="block rounded-[8px] px-4 py-3 text-[15px] hover:bg-linen">
                    {item.label}
                  </Link>
                ),
              )}
            </nav>
          </details>
        </div>
      </Container>
    </header>
  );
}
