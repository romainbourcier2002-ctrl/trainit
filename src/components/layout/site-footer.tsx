import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Logo } from "./logo";

const COLUMNS = [
  {
    title: "Sportifs",
    links: [
      { href: "/coachs", label: "Trouver un coach" },
      { href: "/#comment", label: "Comment ça marche" },
      { href: "/inscription", label: "Créer un compte" },
    ],
  },
  {
    title: "Coachs",
    links: [
      { href: "/devenir-coach", label: "Pour les coachs" },
      { href: "/tarifs", label: "Tarifs" },
      { href: "/inscription?role=coach", label: "Inscrire mon activité" },
    ],
  },
  {
    title: "Légal",
    links: [
      { href: "/mentions-legales", label: "Mentions légales" },
      { href: "/cgu", label: "CGU" },
      { href: "/confidentialite", label: "Confidentialité" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mx-3 mt-auto mb-3 [main+mx-3 mt-auto mb-3]:mt-3 overflow-hidden rounded-5xl bg-ink text-white">
      <Container className="grid gap-12 pt-16 pb-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="space-y-4">
          <Logo tone="light" />
          <p className="max-w-xs text-sm text-muted-dark">
            Les coachs sportifs diplômés de Bordeaux, réservables en deux minutes.
          </p>
        </div>
        {COLUMNS.map((column) => (
          <div key={column.title}>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-dark">
              {column.title}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/80 transition hover:text-lime">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <div aria-hidden className="select-none overflow-hidden px-4">
        <p className="font-display text-[22vw] leading-[0.8] font-extrabold tracking-tighter text-white/[0.06]">
          trainit
        </p>
      </div>
      <Container className="flex flex-wrap justify-between gap-2 border-t border-line-dark py-6 text-xs text-muted-dark">
        <span>© TrainIT. Fait à Bordeaux.</span>
        <span>Paiements sécurisés par Stripe</span>
      </Container>
    </footer>
  );
}
