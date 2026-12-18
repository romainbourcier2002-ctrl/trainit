import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Logo } from "./logo";

const COLUMNS = [
  {
    title: "Sportifs",
    links: [
      { href: "/coachs", label: "Trouver un coach" },
      { href: "/#fonctionnement", label: "Comment ça marche" },
      { href: "/inscription", label: "Créer un compte" },
    ],
  },
  {
    title: "Coachs",
    links: [
      { href: "/devenir-coach", label: "Devenir coach" },
      { href: "/tarifs", label: "Tarifs" },
      { href: "/inscription?role=coach", label: "Inscrire mon activité" },
    ],
  },
  {
    title: "TrainIT",
    links: [
      { href: "/mentions-legales", label: "Mentions légales" },
      { href: "/cgu", label: "Conditions générales" },
      { href: "/confidentialite", label: "Confidentialité" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-brand-950 text-brand-100">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.5fr_repeat(3,1fr)]">
        <div className="space-y-3">
          <Logo inverted />
          <p className="max-w-xs text-sm text-brand-300">
            La plateforme des coachs sportifs diplômés à Bordeaux.
          </p>
        </div>
        {COLUMNS.map((column) => (
          <div key={column.title}>
            <h2 className="text-sm font-semibold text-white">{column.title}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-brand-300 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <Container className="border-t border-white/10 py-6 text-xs text-brand-400">
        © TrainIT. Tous droits réservés.
      </Container>
    </footer>
  );
}
