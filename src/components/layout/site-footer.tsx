import Link from "next/link";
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
      { href: "/devenir-coach", label: "TrainIT Pro" },
      { href: "/devenir-coach/tarifs", label: "Tarifs" },
      { href: "/connexion", label: "Espace coach" },
    ],
  },
  {
    title: "TrainIT",
    links: [
      { href: "/mentions-legales", label: "Contact" },
      { href: "/cgu", label: "Charte des avis" },
    ],
  },
  {
    title: "Informations légales",
    links: [
      { href: "/cgu", label: "CGU et CGV" },
      { href: "/confidentialite", label: "Confidentialité et cookies" },
      { href: "/mentions-legales", label: "Mentions légales" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-ink text-[#d6d1c8]">
      <div className="mx-auto grid max-w-[1280px] grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-8 px-5 pt-14 pb-10 text-sm sm:px-10">
        <div className="flex flex-col gap-2.5">
          <Logo tone="light" />
          <p>Le coaching sportif réservé en ligne, à Bordeaux.</p>
        </div>
        {COLUMNS.map((column) => (
          <div key={column.title} className="flex flex-col gap-2">
            <h2 className="font-semibold text-white">{column.title}</h2>
            {column.links.map((link) => (
              <Link key={link.label} href={link.href} className="hover:text-white">
                {link.label}
              </Link>
            ))}
          </div>
        ))}
      </div>
      <div className="mx-auto max-w-[1280px] px-5 pb-8 text-[13px] text-[#a8a399] sm:px-10">
        <p className="border-t border-[#2e2c29] pt-5">© 2026 TrainIT · Paiements sécurisés par Stripe</p>
      </div>
    </footer>
  );
}
