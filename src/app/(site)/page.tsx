import {
  BadgeCheck,
  CalendarCheck,
  KeyRound,
  ShieldCheck,
  Search,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { SearchForm } from "@/components/search-form";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SPORTS } from "@/lib/content/sports";

const PROMISES = [
  {
    icon: BadgeCheck,
    title: "Des coachs aux diplômes vérifiés",
    text: "Chaque coach transmet ses diplômes et sa carte professionnelle. Nous les vérifions avant de publier son profil.",
  },
  {
    icon: ShieldCheck,
    title: "Un paiement protégé",
    text: "Vous payez en ligne. Le coach n'est payé qu'une fois la séance réalisée.",
  },
  {
    icon: Wallet,
    title: "Aucun frais pour les sportifs",
    text: "Créer un compte et réserver sur TrainIT est gratuit. Vous payez seulement votre séance.",
  },
];

const STEPS = [
  {
    icon: Search,
    title: "Trouvez votre coach",
    text: "Filtrez par sport et par quartier, comparez les profils, les diplômes et les tarifs.",
  },
  {
    icon: CalendarCheck,
    title: "Réservez en ligne",
    text: "Choisissez un créneau libre et réglez la séance par carte. Le paiement est mis de côté.",
  },
  {
    icon: KeyRound,
    title: "Validez avec votre code",
    text: "À la fin de la séance, donnez votre code à 6 chiffres au coach. C'est ce qui déclenche son paiement.",
  },
];

const FAQ = [
  {
    q: "Comment savez-vous qu'un coach est diplômé ?",
    a: "Le coach nous envoie ses diplômes (BPJEPS, licence STAPS, DEJEPS…) et sa carte professionnelle. Nous les contrôlons avant que son profil soit visible.",
  },
  {
    q: "Que se passe-t-il si la séance n'a pas lieu ?",
    a: "Tant que vous n'avez pas donné votre code, le coach n'est pas payé. En cas d'annulation, votre séance est remboursée selon les conditions du coach.",
  },
  {
    q: "Combien coûte TrainIT pour un sportif ?",
    a: "Rien. TrainIT est financé par l'abonnement des coachs. Vous payez uniquement le prix de la séance fixé par le coach.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-white">
        <Container className="grid gap-12 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-28">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-700 ring-1 ring-brand-200">
              <span className="size-1.5 rounded-full bg-brand-600" aria-hidden />
              Bientôt à Bordeaux
            </p>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Le coach sportif diplômé qu&apos;il vous faut,{" "}
              <span className="text-brand-600">près de chez vous.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted">
              Trouvez un coach vérifié, réservez votre séance en quelques clics et ne payez le coach
              qu&apos;une fois la séance faite.
            </p>
            <SearchForm className="mt-10 max-w-2xl" />
            <p className="mt-4 text-sm text-muted">
              Vous êtes coach ?{" "}
              <Link href="/devenir-coach" className="font-semibold text-brand-700 hover:underline">
                Rejoignez TrainIT
              </Link>
            </p>
          </div>

          <div aria-hidden className="relative hidden lg:block">
            <div className="absolute -inset-10 rounded-full bg-brand-200/40 blur-3xl" />
            <div className="relative space-y-4 rounded-3xl border border-line bg-white p-6 shadow-xl shadow-brand-900/10">
              <div className="flex items-center gap-4">
                <div className="size-14 rounded-2xl bg-brand-100" />
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">Coach vérifié</span>
                    <BadgeCheck className="size-4 text-brand-600" />
                  </div>
                  <div className="text-sm text-muted">Musculation · Remise en forme</div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold">45 €</div>
                  <div className="text-xs text-muted">la séance</div>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2 text-center text-sm">
                {["Lun 9h", "Lun 18h", "Mar 7h", "Mer 12h"].map((slot, i) => (
                  <div
                    key={slot}
                    className={
                      i === 1
                        ? "rounded-xl bg-brand-600 py-2 font-semibold text-white"
                        : "rounded-xl bg-surface py-2 text-ink"
                    }
                  >
                    {slot}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-brand-50 p-4">
                <KeyRound className="size-5 text-brand-700" />
                <div className="text-sm">
                  <div className="font-semibold">Votre code de séance</div>
                  <div className="font-mono tracking-[0.4em] text-brand-700">482 913</div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Promises */}
      <section className="py-20">
        <Container className="grid gap-6 md:grid-cols-3">
          {PROMISES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-line p-6">
              <Icon className="size-6 text-brand-600" aria-hidden />
              <h2 className="mt-4 text-lg font-semibold">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
            </div>
          ))}
        </Container>
      </section>

      {/* How it works */}
      <section id="fonctionnement" className="scroll-mt-20 bg-surface py-20">
        <Container>
          <h2 className="text-3xl font-bold tracking-tight">Comment ça marche</h2>
          <p className="mt-3 max-w-2xl text-muted">
            Trois étapes, et un code à 6 chiffres qui protège votre paiement.
          </p>
          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, text }, index) => (
              <li key={title} className="relative">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-brand-600 text-white">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="text-sm font-semibold text-brand-700">Étape {index + 1}</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Sports */}
      <section className="py-20">
        <Container>
          <h2 className="text-3xl font-bold tracking-tight">Tous les sports, un seul endroit</h2>
          <ul className="mt-8 flex flex-wrap gap-3">
            {SPORTS.map((sport) => (
              <li key={sport.slug}>
                <Link
                  href={`/coachs?sport=${sport.slug}`}
                  className="inline-flex rounded-full border border-line px-4 py-2 text-sm font-medium hover:border-brand-300 hover:bg-brand-50"
                >
                  {sport.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Coach CTA */}
      <section className="pb-20">
        <Container>
          <div className="grid gap-8 rounded-3xl bg-brand-700 p-10 text-white md:grid-cols-[1.4fr_1fr] md:items-center md:p-14">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Vous êtes coach sportif diplômé ?</h2>
              <p className="mt-4 max-w-xl text-brand-100">
                Recevez des réservations en ligne, encaissez sans relancer vos clients et gagnez en
                visibilité à Bordeaux. Abonnement dès 39 € par mois, sans commission cachée.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <ButtonLink href="/devenir-coach" size="lg" variant="inverse">
                Découvrir l&apos;offre
              </ButtonLink>
              <ButtonLink
                href="/tarifs"
                size="lg"
                variant="outline-inverse"
              >
                Voir les tarifs
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="border-t border-line py-20">
        <Container className="max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight">Questions fréquentes</h2>
          <div className="mt-8 divide-y divide-line">
            {FAQ.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                  {item.q}
                  <span className="text-brand-600 transition-transform group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-6 text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
