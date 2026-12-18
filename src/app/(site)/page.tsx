import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarCheck,
  KeyRound,
  Lock,
  Search,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { HeroVisual } from "@/components/home/hero-visual";
import { SportsMarquee } from "@/components/home/marquee";
import { SearchForm } from "@/components/search-form";
import { ButtonLink } from "@/components/ui/button";
import { Container, Eyebrow } from "@/components/ui/container";
import { AREAS, SPORTS } from "@/lib/content/sports";

const STEPS = [
  {
    icon: Search,
    title: "Choisis ton coach",
    text: "Filtre par sport, quartier et budget. Chaque profil affiche ses diplômes vérifiés.",
  },
  {
    icon: CalendarCheck,
    title: "Réserve un créneau",
    text: "Tu vois les vraies disponibilités. Tu réserves et tu paies en deux minutes, sans échange de messages.",
  },
  {
    icon: KeyRound,
    title: "Donne ton code",
    text: "En fin de séance, tu donnes ton code à 6 chiffres au coach. C'est lui qui déclenche son paiement.",
  },
];

const FLOW = [
  { label: "Tu réserves", detail: "Paiement par carte" },
  { label: "L'argent est bloqué", detail: "Le coach ne le touche pas encore" },
  { label: "Tu t'entraînes", detail: "La séance a lieu" },
  { label: "Tu donnes ton code", detail: "Le coach est payé" },
];

const FAQ = [
  {
    q: "Comment savez-vous qu'un coach est diplômé ?",
    a: "Chaque coach nous transmet ses diplômes (BPJEPS, licence STAPS, DEJEPS…) et sa carte professionnelle. Nous les contrôlons avant de publier son profil, et le badge vérifié n'apparaît qu'ensuite.",
  },
  {
    q: "Et si la séance n'a pas lieu ?",
    a: "Tant que tu n'as pas donné ton code, le coach n'est pas payé. Si la séance est annulée, tu es remboursé selon les conditions d'annulation affichées sur la réservation.",
  },
  {
    q: "Combien ça coûte pour un sportif ?",
    a: "Rien. Pas d'abonnement, pas de frais de service. Tu paies uniquement le prix de la séance fixé par le coach.",
  },
  {
    q: "Je suis coach, combien ça me coûte ?",
    a: "Un abonnement mensuel à partir de 39 €, sans engagement. Aucune commission n'est prélevée sur tes séances : tu gardes 100 % de ce que paie ton client.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ───────────────────────── Hero ───────────────────────── */}
      <section className="px-3 pt-3">
        <div className="grain relative overflow-hidden rounded-5xl bg-ink text-white">
          <div className="pointer-events-none absolute -top-40 -right-40 size-[520px] rounded-full bg-lime/10 blur-3xl" />
          <Container className="relative grid gap-14 pt-20 pb-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:pt-28 lg:pb-24">
            <div className="animate-rise">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] px-3 py-1.5 text-xs font-semibold ring-1 ring-white/15">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-lime" />
                </span>
                Lancement à Bordeaux
              </p>
              <h1 className="mt-7 font-display text-[clamp(2.75rem,7vw,5.75rem)] leading-[0.92] font-extrabold">
                Ton coach.
                <br />
                <span className="text-lime">Diplômé.</span>
                <br />
                Près de chez toi.
              </h1>
              <p className="mt-7 max-w-lg text-lg leading-relaxed text-white/70">
                Trouve un coach sportif vérifié à Bordeaux, réserve en deux minutes et ne le paie
                qu&apos;une fois la séance faite.
              </p>
              <SearchForm tone="dark" className="mt-10 max-w-2xl" />
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/60">
                <span className="flex items-center gap-1.5">
                  <BadgeCheck className="size-4 text-lime" /> Diplômes vérifiés
                </span>
                <span className="flex items-center gap-1.5">
                  <Lock className="size-4 text-lime" /> Paiement bloqué jusqu&apos;à la séance
                </span>
                <span className="flex items-center gap-1.5">
                  <Wallet className="size-4 text-lime" /> 0 € de frais
                </span>
              </div>
            </div>
            <div className="animate-rise [animation-delay:150ms]">
              <HeroVisual />
            </div>
          </Container>
        </div>
      </section>

      <SportsMarquee />

      {/* ───────────────────────── Bento ───────────────────────── */}
      <section className="py-16 sm:py-24">
        <Container>
          <Eyebrow>Pourquoi TrainIT</Eyebrow>
          <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[1.02] font-extrabold sm:text-6xl">
            Fini les coachs trouvés au hasard sur Instagram.
          </h2>

          <div className="mt-14 grid gap-4 md:grid-cols-6 md:grid-rows-[auto_auto]">
            {/* Verified */}
            <article className="relative overflow-hidden rounded-4xl bg-card p-8 ring-1 ring-line md:col-span-4">
              <BadgeCheck className="size-9 fill-lime text-ink" aria-hidden />
              <h3 className="mt-6 font-display text-3xl font-bold">100 % des coachs vérifiés</h3>
              <p className="mt-3 max-w-md text-muted">
                Diplômes d&apos;État, carte professionnelle, identité : on contrôle tout avant de publier un
                profil. Tu sais à qui tu confies ton corps.
              </p>
              <div aria-hidden className="mt-8 flex flex-wrap gap-2">
                {["BPJEPS", "DEJEPS", "Licence STAPS", "Master STAPS", "Carte pro"].map((d) => (
                  <span
                    key={d}
                    className="inline-flex items-center gap-1.5 rounded-full bg-paper px-3.5 py-1.5 text-sm font-medium"
                  >
                    <span className="size-1.5 rounded-full bg-success" /> {d}
                  </span>
                ))}
              </div>
            </article>

            {/* Free */}
            <article className="flex flex-col justify-between rounded-4xl bg-lime p-8 md:col-span-2">
              <Wallet className="size-9" aria-hidden />
              <div>
                <p className="font-display text-7xl font-extrabold">0 €</p>
                <p className="mt-2 font-medium">
                  de frais pour les sportifs. Tu paies la séance, point.
                </p>
              </div>
            </article>

            {/* Escrow */}
            <article className="grain relative overflow-hidden rounded-4xl bg-ink p-8 text-white md:col-span-3">
              <ShieldCheck className="size-9 text-lime" aria-hidden />
              <h3 className="mt-6 font-display text-3xl font-bold">Ton argent est protégé</h3>
              <p className="mt-3 text-white/70">
                Ton paiement est bloqué chez Stripe. Le coach n&apos;est payé qu&apos;une fois que tu lui donnes
                ton code, en fin de séance.
              </p>
              <div aria-hidden className="mt-8 flex gap-2">
                {"482913".split("").map((digit, i) => (
                  <span
                    key={i}
                    className="grid h-14 w-11 place-items-center rounded-2xl bg-white/[0.08] font-mono text-2xl font-bold text-lime ring-1 ring-white/15"
                  >
                    {digit}
                  </span>
                ))}
              </div>
            </article>

            {/* Local */}
            <article className="rounded-4xl bg-card p-8 ring-1 ring-line md:col-span-3">
              <Sparkles className="size-9" aria-hidden />
              <h3 className="mt-6 font-display text-3xl font-bold">Dans ton quartier</h3>
              <p className="mt-3 text-muted">À domicile, au parc, en salle ou en visio. Partout dans Bordeaux Métropole.</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {AREAS.slice(0, 9).map((area) => (
                  <li key={area}>
                    <Link
                      href={`/coachs?lieu=${encodeURIComponent(area)}`}
                      className="inline-flex rounded-full px-3.5 py-1.5 text-sm font-medium ring-1 ring-line transition hover:bg-ink hover:text-white"
                    >
                      {area}
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </Container>
      </section>

      {/* ───────────────────────── How it works ───────────────────────── */}
      <section id="comment" className="scroll-mt-24 py-16 sm:py-24">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Comment ça marche</Eyebrow>
              <h2 className="mt-4 font-display text-4xl leading-[1.02] font-extrabold sm:text-6xl">
                Trois étapes. Zéro prise de tête.
              </h2>
            </div>
            <ButtonLink href="/coachs" variant="secondary" size="lg">
              Voir les coachs <ArrowRight className="size-4" />
            </ButtonLink>
          </div>
          <ol className="mt-14 grid gap-4 md:grid-cols-3">
            {STEPS.map(({ icon: Icon, title, text }, index) => (
              <li key={title} className="group relative rounded-4xl bg-card p-8 ring-1 ring-line transition hover:-translate-y-1 hover:shadow-xl">
                <span className="font-display text-8xl leading-none font-extrabold text-ink/[0.07] transition group-hover:text-lime">
                  0{index + 1}
                </span>
                <span className="absolute top-8 right-8 grid size-12 place-items-center rounded-2xl bg-ink text-lime">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold">{title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ───────────────────────── Escrow flow ───────────────────────── */}
      <section className="px-3">
        <div className="grain overflow-hidden rounded-5xl bg-ink py-20 text-white sm:py-28">
          <Container>
            <Eyebrow className="text-lime">Paiement sous séquestre</Eyebrow>
            <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[1.02] font-extrabold sm:text-6xl">
              Le coach est payé quand <span className="text-lime">toi</span> tu le décides.
            </h2>
            <ol className="mt-16 grid gap-px overflow-hidden rounded-4xl bg-line-dark sm:grid-cols-2 lg:grid-cols-4">
              {FLOW.map((step, index) => (
                <li key={step.label} className="bg-ink-2 p-7">
                  <span
                    className={
                      index === FLOW.length - 1
                        ? "grid size-10 place-items-center rounded-full bg-lime font-bold text-ink"
                        : "grid size-10 place-items-center rounded-full bg-white/10 font-bold"
                    }
                  >
                    {index + 1}
                  </span>
                  <p className="mt-8 font-display text-xl font-bold">{step.label}</p>
                  <p className="mt-1 text-sm text-white/60">{step.detail}</p>
                </li>
              ))}
            </ol>
          </Container>
        </div>
      </section>

      {/* ───────────────────────── Coaches ───────────────────────── */}
      <section className="py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow>Pour les coachs</Eyebrow>
            <h2 className="mt-4 font-display text-4xl leading-[1.02] font-extrabold sm:text-6xl">
              Remplis ton agenda. Garde 100 % de tes séances.
            </h2>
            <p className="mt-6 max-w-lg text-lg text-muted">
              Réservations en ligne, paiement garanti, profil vérifié qui rassure. Un abonnement dès 39 € par
              mois, sans commission et sans engagement.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/devenir-coach" size="lg">
                Devenir coach TrainIT <ArrowUpRight className="size-4" />
              </ButtonLink>
              <ButtonLink href="/tarifs" variant="secondary" size="lg">
                Voir les tarifs
              </ButtonLink>
            </div>
          </div>

          {/* Dashboard preview */}
          <div aria-hidden className="rounded-5xl bg-card p-6 shadow-2xl shadow-black/10 ring-1 ring-line sm:p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted">Encaissé ce mois-ci</p>
                <p className="font-display text-5xl font-extrabold">1 840 €</p>
              </div>
              <span className="rounded-full bg-lime px-3 py-1 text-sm font-semibold">+24 %</span>
            </div>
            <div className="mt-8 flex h-36 items-end gap-2">
              {[38, 52, 44, 70, 58, 82, 66, 90, 74, 100, 86, 96].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className={i === 11 ? "flex-1 rounded-t-xl bg-ink" : "flex-1 rounded-t-xl bg-ink/10"}
                />
              ))}
            </div>
            <div className="mt-6 space-y-2">
              {[
                ["Lun. 18:00", "Thomas · Musculation", "Payée"],
                ["Mar. 07:30", "Inès · Course à pied", "À valider"],
              ].map(([when, who, status]) => (
                <div key={when} className="flex items-center justify-between rounded-2xl bg-paper px-4 py-3 text-sm">
                  <span className="font-semibold">{when}</span>
                  <span className="text-muted">{who}</span>
                  <span
                    className={
                      status === "Payée"
                        ? "rounded-full bg-success/10 px-2.5 py-0.5 text-xs font-semibold text-success"
                        : "rounded-full bg-ink px-2.5 py-0.5 text-xs font-semibold text-lime"
                    }
                  >
                    {status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ───────────────────────── Sports grid ───────────────────────── */}
      <section className="pb-16 sm:pb-24">
        <Container>
          <h2 className="font-display text-3xl font-extrabold sm:text-4xl">Par où tu commences ?</h2>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {SPORTS.map((sport) => (
              <li key={sport.slug}>
                <Link
                  href={`/coachs?sport=${sport.slug}`}
                  className="group flex items-center justify-between rounded-3xl bg-card p-5 ring-1 ring-line transition hover:bg-ink hover:text-white"
                >
                  <span>
                    <span className="block text-2xl" aria-hidden>
                      {sport.emoji}
                    </span>
                    <span className="mt-3 block font-semibold">{sport.label}</span>
                  </span>
                  <ArrowUpRight className="size-5 opacity-40 transition group-hover:text-lime group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ───────────────────────── FAQ ───────────────────────── */}
      <section className="pb-16 sm:pb-24">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="mt-4 font-display text-4xl leading-[1.02] font-extrabold sm:text-5xl">
              Tu te poses des questions ?
            </h2>
          </div>
          <div className="space-y-3">
            {FAQ.map((item) => (
              <details key={item.q} className="group rounded-3xl bg-card px-6 ring-1 ring-line open:ring-ink">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span
                    aria-hidden
                    className="grid size-8 shrink-0 place-items-center rounded-full bg-paper text-lg transition group-open:rotate-45 group-open:bg-lime"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-6 leading-relaxed text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* ───────────────────────── Final CTA ───────────────────────── */}
      <section className="px-3 pb-3">
        <div className="relative overflow-hidden rounded-5xl bg-lime px-6 py-20 text-center sm:py-28">
          <h2 className="mx-auto max-w-4xl font-display text-5xl leading-[0.95] font-extrabold sm:text-7xl">
            Ta prochaine séance commence ici.
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/coachs" size="lg">
              Trouver mon coach <ArrowRight className="size-4" />
            </ButtonLink>
            <ButtonLink href="/devenir-coach" size="lg" variant="secondary">
              Je suis coach
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
