import Link from "next/link";
import { Container } from "@/components/ui/container";
import { AREAS } from "@/lib/content/sports";
import { Logo } from "./logo";

const COLUMNS = [
  {
    title: "Sportifs",
    links: [
      { href: "/coachs", label: "Trouver un coach" },
      { href: "/comment-ca-marche", label: "Comment ça marche" },
      { href: "/inscription", label: "Créer un compte" },
    ],
  },
  {
    title: "Coachs",
    links: [
      { href: "/devenir-coach", label: "Rejoindre TrainIT" },
      { href: "/devenir-coach/tarifs", label: "Tarifs coachs" },
      { href: "/connexion", label: "Espace coach" },
    ],
  },
  {
    title: "TrainIT",
    links: [
      { href: "/mentions-legales", label: "Mentions légales" },
      { href: "/cgu", label: "CGU" },
      { href: "/cgv", label: "CGV" },
      { href: "/confidentialite", label: "Confidentialité" },
      { href: "/cookies", label: "Cookies" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-ink text-white">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.3fr_repeat(3,1fr)]">
        <div className="space-y-4">
          <Logo tone="light" />
          <p className="max-w-xs text-[15px] leading-relaxed text-white/60">
            Les coachs sportifs diplômés de Bordeaux, réservables en ligne.
          </p>
        </div>
        {COLUMNS.map((column) => (
          <div key={column.title}>
            <h2 className="text-[13px] font-semibold tracking-[0.12em] text-white/50 uppercase">{column.title}</h2>
            <ul className="mt-4 space-y-3 text-[15px]">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/80 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <Container className="border-t border-white/10 py-8">
        <p className="text-[13px] font-semibold tracking-[0.12em] text-white/50 uppercase">Coachs par quartier</p>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {AREAS.map((area) => (
            <li key={area}>
              <Link href={`/coachs?lieu=${encodeURIComponent(area)}`} className="text-white/60 hover:text-white">
                Coach sportif {area}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
      <Container className="flex flex-wrap justify-between gap-2 border-t border-white/10 py-6 text-[13px] text-white/50">
        <span>© TrainIT · Bordeaux</span>
        <span>Paiements sécurisés par Stripe</span>
      </Container>
    </footer>
  );
}
