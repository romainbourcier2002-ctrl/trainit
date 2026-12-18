import { Menu } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "./logo";

const NAV = [
  { href: "/coachs", label: "Trouver un coach" },
  { href: "/#comment", label: "Comment ça marche" },
  { href: "/devenir-coach", label: "Pour les coachs" },
  { href: "/tarifs", label: "Tarifs" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 px-3 pt-3">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 rounded-full bg-card/80 py-2 pr-2 pl-5 shadow-[0_1px_0_rgb(0_0_0/0.04),0_8px_30px_-12px_rgb(0_0_0/0.15)] ring-1 ring-line/80 backdrop-blur-xl">
        <Logo />
        <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-muted transition hover:bg-ink/5 hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1.5">
          <ButtonLink href="/connexion" variant="ghost" size="sm" className="hidden sm:inline-flex">
            Connexion
          </ButtonLink>
          <ButtonLink href="/inscription" size="sm">
            S&apos;inscrire
          </ButtonLink>
          <details className="group relative lg:hidden">
            <summary
              aria-label="Menu"
              className="grid size-9 cursor-pointer list-none place-items-center rounded-full hover:bg-ink/5 [&::-webkit-details-marker]:hidden"
            >
              <Menu className="size-5" />
            </summary>
            <nav className="absolute top-12 right-0 w-60 rounded-3xl bg-card p-2 shadow-xl ring-1 ring-line">
              {[...NAV, { href: "/connexion", label: "Connexion" }].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block rounded-2xl px-4 py-3 text-sm font-medium hover:bg-paper"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
