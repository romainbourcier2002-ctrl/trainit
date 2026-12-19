import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { CoachTile } from "@/components/coach-card";
import { DemoNotice } from "@/components/demo-notice";
import { SearchForm } from "@/components/search-form";
import { FEATURED_SPORTS } from "@/lib/content/sports";
import { featuredCoaches, isDemoMode } from "@/lib/data/coaches";
import { parisDay } from "@/lib/time/paris";

const STEPS = [
  {
    title: "Choisissez votre coach",
    text: "Comparez les diplômes, les avis, les prix et les disponibilités près de chez vous.",
  },
  {
    title: "Réservez et payez en ligne",
    text: "Votre paiement est conservé par TrainIT jusqu'à la séance. Annulation gratuite jusqu'à 24 h avant.",
  },
  {
    title: "Donnez votre code au coach",
    text: "À la fin de la séance, vous lui donnez votre code à 6 chiffres. C'est ce qui déclenche son paiement.",
  },
];

const icon = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "#141414",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

const TRUST = [
  {
    label: "Diplômes vérifiés par TrainIT",
    icon: (
      <svg {...icon}>
        <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    label: "Paiement sécurisé",
    icon: (
      <svg {...icon}>
        <rect x="5" y="11" width="14" height="10" rx="2" />
        <path d="M8 11V8a4 4 0 018 0v3" />
      </svg>
    ),
  },
  {
    label: "Annulation gratuite jusqu'à 24 h avant",
    icon: (
      <svg {...icon}>
        <rect x="4" y="5" width="16" height="16" rx="2" />
        <path d="M4 10h16M9 3v4M15 3v4" />
      </svg>
    ),
  },
  {
    label: "Avis de sportifs ayant réservé",
    icon: (
      <svg {...icon}>
        <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9L12 3.5z" />
      </svg>
    ),
  },
];

const LOCAL_LINKS = [
  { label: "Coach sportif Chartrons", href: "/coachs?lieu=Chartrons" },
  { label: "Coach sportif Bastide", href: "/coachs?lieu=Bastide" },
  { label: "Coach sportif Caudéran", href: "/coachs?lieu=Caud%C3%A9ran" },
  { label: "Pilates Bordeaux", href: "/coachs?sport=pilates" },
  { label: "Renforcement Mérignac", href: "/coachs?sport=renforcement&lieu=M%C3%A9rignac" },
  { label: "Running Bordeaux", href: "/coachs?sport=course-a-pied" },
  { label: "Coach à domicile Talence", href: "/coachs?lieu=Talence&format=domicile" },
  { label: "Tous les coachs", href: "/coachs" },
];

const FAQ = [
  {
    q: "Comment TrainIT vérifie-t-il les coachs ?",
    a: "Avant de publier un profil, nous contrôlons la pièce d'identité du coach, son diplôme d'État ou sa certification RNCP, et son attestation d'assurance RC Pro quand il en a une.",
  },
  {
    q: "Quand mon paiement est-il versé au coach ?",
    a: "Vous payez en ligne au moment de réserver, et TrainIT conserve le paiement. Le coach est payé quand il saisit le code à 6 chiffres que vous lui donnez à la fin de la séance.",
  },
  {
    q: "Puis-je annuler ou déplacer une séance ?",
    a: "Oui, depuis votre espace. L'annulation est gratuite et remboursée en totalité jusqu'au délai indiqué par le coach, en général 24 h avant la séance.",
  },
  {
    q: "Les séances à domicile coûtent-elles plus cher ?",
    a: "Chaque coach fixe ses prix, et le prix de chaque séance est affiché avant de réserver. TrainIT ne prend aucun frais de service aux sportifs.",
  },
];

const wrap = "mx-auto w-full max-w-[1280px] px-5 sm:px-10";
const h2 = "text-[30px] leading-tight font-medium tracking-[-0.015em]";

export default function HomePage() {
  return (
    <>
      <section className="relative flex min-h-[580px] items-center overflow-hidden">
        <Image
          src="/photos/accueil-coach-salle.jpg"
          alt="Une coach accompagne une sportive en salle"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "center 40%" }}
        />
        <div className="absolute inset-0 bg-[rgb(20_20_20/0.42)]" />
        <div className={`${wrap} relative flex flex-col gap-5 py-[72px]`}>
          <h1 className="max-w-[660px] text-[38px] leading-[1.08] font-medium tracking-[-0.025em] text-white sm:text-[46px]">
            Réservez un coach sportif diplômé à Bordeaux
          </h1>
          <p className="max-w-[560px] text-lg text-[#f1eee8]">
            Séances à domicile, en salle, en extérieur ou en visio. Vous payez en ligne, le coach est payé après la
            séance.
          </p>
          <SearchForm className="mt-2 max-w-[920px]" />
          <p className="text-sm text-[#f1eee8]">
            Recherches fréquentes :{" "}
            <Link href="/coachs?sport=renforcement&lieu=Chartrons" className="text-white underline">
              Renforcement aux Chartrons
            </Link>{" "}
            ·{" "}
            <Link href="/coachs?sport=pilates&lieu=Caud%C3%A9ran" className="text-white underline">
              Pilates à Caudéran
            </Link>{" "}
            ·{" "}
            <Link href="/coachs?sport=course-a-pied" className="text-white underline">
              Running sur les quais
            </Link>
          </p>
        </div>
      </section>

      <section className={`${wrap} pt-[72px]`}>
        <h2 className={`${h2} mb-[22px]`}>Trouvez votre spécialité</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {FEATURED_SPORTS.map((sport) => (
            <Link key={sport.slug} href={`/coachs?sport=${sport.slug}`} className="group flex flex-col gap-2.5">
              <span className="relative aspect-[4/5] overflow-hidden rounded-[10px] bg-stone">
                <Image
                  src={sport.photo}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 200px, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  style={{ objectPosition: sport.position }}
                />
              </span>
              <span className="text-base font-semibold">{sport.label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className={`${wrap} pt-[72px]`}>
        <div className="mb-[22px] flex flex-wrap items-baseline justify-between gap-4">
          <h2 className={h2}>Disponibles cette semaine près de vous</h2>
          <Link href="/coachs" className="text-[15px] font-medium underline underline-offset-4">
            Voir tous les coachs
          </Link>
        </div>
        <Suspense fallback={<TilesSkeleton />}>
          <FeaturedCoaches />
        </Suspense>
      </section>

      <section className="mt-20 bg-linen">
        <div className={`${wrap} py-[72px]`}>
          <h2 className={`${h2} mb-8`}>Comment ça marche</h2>
          <ol className="grid gap-10 md:grid-cols-3">
            {STEPS.map((step, index) => (
              <li key={step.title} className="flex flex-col gap-2.5">
                <span className="grid size-[34px] place-items-center rounded-full border-[1.5px] border-ink font-semibold">
                  {index + 1}
                </span>
                <h3 className="text-[19px] font-semibold">{step.title}</h3>
                <p className="text-body">{step.text}</p>
              </li>
            ))}
          </ol>
          <ul className="mt-12 flex flex-wrap gap-x-10 gap-y-4 border-t border-[#e2ddd4] pt-7">
            {TRUST.map((item) => (
              <li key={item.label} className="flex items-center gap-2.5 font-semibold">
                {item.icon}
                {item.label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${wrap} pt-20`}>
        <div className="flex flex-wrap overflow-hidden rounded-[16px] bg-ink">
          <div className="flex flex-[1_1_420px] flex-col justify-center gap-4 p-8 sm:p-14">
            <p className="text-sm font-semibold text-[#b9e3cc]">TrainIT Pro</p>
            <h2 className="text-[34px] leading-[1.12] font-medium tracking-[-0.02em] text-white">
              Vous êtes coach sportif ? Remplissez votre agenda, sans commission.
            </h2>
            <p className="max-w-[460px] text-[#d6d1c8]">
              Vos clients réservent et paient en ligne. Vous êtes payé après chaque séance. Essai gratuit de 14 jours,
              puis à partir de 39 € par mois.
            </p>
            <Link
              href="/devenir-coach"
              className="mt-2 self-start rounded-[8px] bg-white px-5 py-[13px] font-semibold text-ink hover:bg-linen"
            >
              Découvrir TrainIT Pro
            </Link>
          </div>
          <div className="relative min-h-[300px] flex-[1_1_360px] md:min-h-[440px]">
            <Image
              src="/photos/coach-programme.jpg"
              alt="Un coach et sa cliente préparent un programme"
              fill
              sizes="(min-width: 1280px) 560px, 100vw"
              className="object-cover"
              style={{ objectPosition: "center 40%" }}
            />
          </div>
        </div>
      </section>

      <section className={`${wrap} grid gap-14 py-20 lg:grid-cols-2`}>
        <div>
          <h2 className="mb-[18px] text-[22px] font-semibold">Coachs par quartier et par spécialité</h2>
          <div className="flex flex-wrap gap-2">
            {LOCAL_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="rounded-full border border-line-strong px-3.5 py-2 text-sm hover:border-ink"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-[18px] text-[22px] font-semibold">Questions fréquentes</h2>
          <div className="border-t border-line">
            {FAQ.map(({ q, a }) => (
              <details key={q} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-base [&::-webkit-details-marker]:hidden">
                  {q}
                  <span aria-hidden className="text-xl transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="pb-4 text-body">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

async function FeaturedCoaches() {
  const coaches = await featuredCoaches(4);
  const today = parisDay(new Date());
  if (!coaches.length) {
    return (
      <p className="rounded-[12px] border border-line px-6 py-10 text-center text-body">
        Les premiers coachs arrivent bientôt à Bordeaux.
      </p>
    );
  }
  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {coaches.map((coach) => (
          <CoachTile key={coach.id} coach={coach} today={today} />
        ))}
      </div>
      {isDemoMode() ? <DemoNotice className="mt-6" /> : null}
    </>
  );
}

function TilesSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4" aria-busy>
      {Array.from({ length: 4 }, (_, index) => (
        <div key={index} className="aspect-[4/3] animate-pulse rounded-[10px] bg-linen" />
      ))}
    </div>
  );
}
