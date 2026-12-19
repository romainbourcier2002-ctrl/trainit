import Image from "next/image";
import Link from "next/link";
import { SearchForm } from "@/components/search-form";
import { SportsCarousel } from "@/components/sports-carousel";

/*
 * TrainIT's own home page, validated by Romain on 19 Dec. 2026. It does not
 * depend on which coaches are available: no coach tiles here, on purpose.
 */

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
  width: 30,
  height: 30,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "#141414",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

const PROMISES = [
  {
    title: "Diplômes vérifiés",
    text: "Pièce d'identité, diplôme d'État et assurance contrôlés avant chaque publication.",
    icon: (
      <svg {...icon}>
        <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Paiement sécurisé",
    text: "Votre paiement est conservé jusqu'à la séance. Sans votre code, le coach n'est pas payé.",
    icon: (
      <svg {...icon}>
        <rect x="5" y="11" width="14" height="10" rx="2" />
        <path d="M8 11V8a4 4 0 018 0v3" />
      </svg>
    ),
  },
  {
    title: "Annulation gratuite",
    text: "Jusqu'à 24 h avant la séance, avec un remboursement intégral.",
    icon: (
      <svg {...icon}>
        <rect x="4" y="5" width="16" height="16" rx="2" />
        <path d="M4 10h16M9 3v4M15 3v4" />
      </svg>
    ),
  },
  {
    title: "Avis vérifiés",
    text: "Seuls les sportifs dont la séance a été validée par code peuvent laisser un avis.",
    icon: (
      <svg {...icon}>
        <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9L12 3.5z" />
      </svg>
    ),
  },
];

const PRO_FACTS = [
  { value: "0 %", text: "de commission sur vos séances" },
  { value: "14 jours", text: "d'essai gratuit, sans carte bancaire" },
  { value: "39 €", text: "par mois pour démarrer, sans engagement" },
  { value: "1 code", text: "à saisir après la séance pour être payé" },
];

const QUARTIERS = ["Chartrons", "Bastide", "Caudéran", "Saint-Michel", "Saint-Seurin", "Nansouty", "Mérignac", "Talence"];

const LOCAL = [
  { slug: "renforcement", label: "Renforcement", title: "Nos coachs de renforcement" },
  { slug: "remise-en-forme", label: "Remise en forme", title: "Nos coachs de remise en forme" },
  { slug: "course-a-pied", label: "Running", title: "Nos coachs de running" },
  { slug: "yoga", label: "Yoga", title: "Nos profs de yoga" },
  { slug: "boxe", label: "Boxe", title: "Nos coachs de boxe" },
];

const wrap = "mx-auto w-full max-w-[1160px] px-5 sm:px-10 xl:px-0";
const eyebrow = "text-[13px] font-semibold tracking-[0.06em] text-muted";
const h2 = "mt-[18px] max-w-[760px] text-[34px] leading-[1.1] font-normal tracking-[-0.02em] sm:text-[44px]";

function Eyebrow({ children, light }: { children: string; light?: boolean }) {
  return (
    <>
      <p className={light ? `${eyebrow} text-[#b9e3cc]` : eyebrow}>{children}</p>
      <span aria-hidden className="mt-2.5 -ml-5 block h-0.5 w-10 bg-action" />
    </>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="relative flex min-h-[640px] items-center justify-center overflow-hidden lg:h-[780px]">
        <Image
          src="/photos/accueil-piste.jpg"
          alt="Des sportifs et leur coach sur une piste d'athlétisme"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "center 40%" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(20_20_20/0.55)_0%,rgb(20_20_20/0.35)_45%,rgb(20_20_20/0.5)_100%)]" />
        <div className="relative flex w-full max-w-[910px] flex-col items-center px-5 pt-24 pb-16 text-center sm:px-10">
          <h1 className="text-[38px] leading-[1.08] font-medium tracking-[-0.025em] text-white sm:text-[48px]">
            Réservez votre coach sportif
          </h1>
          <p className="mt-4 text-[17px] text-[#f1eee8]">
            Diplômé <span aria-hidden>&nbsp;•&nbsp;</span> Vérifié <span aria-hidden>&nbsp;•&nbsp;</span> À Bordeaux
          </p>
          <SearchForm className="mt-9 w-full max-w-[870px] text-left" />
        </div>
      </section>

      <section className="pt-[120px]">
        <SportsCarousel />
      </section>

      <section className={`${wrap} pt-[140px]`}>
        <Eyebrow>COMMENT ÇA MARCHE</Eyebrow>
        <h2 className={h2}>Vous payez en ligne, le coach est payé après la séance</h2>
        <ol className="mt-12 grid overflow-hidden rounded-[12px] border border-[#e2ddd4] md:grid-cols-3">
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className="flex flex-col gap-3 border-[#e2ddd4] p-9 not-first:border-t md:not-first:border-t-0 md:not-first:border-l"
            >
              <span className="text-[40px] leading-none font-normal">{index + 1}</span>
              <h3 className="mt-6 text-lg font-semibold">{step.title}</h3>
              <p className="text-base leading-normal text-body">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-[140px] bg-linen">
        <div className={`${wrap} py-[110px]`}>
          <Eyebrow>NOS ENGAGEMENTS</Eyebrow>
          <h2 className={h2}>Des coachs vérifiés, des séances garanties</h2>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROMISES.map((item) => (
              <li key={item.title} className="flex flex-col gap-3 rounded-[12px] bg-white p-8">
                {item.icon}
                <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
                <p className="text-base leading-normal text-body">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ink">
        <div className={`${wrap} py-[110px]`}>
          <Eyebrow light>TRAINIT PRO</Eyebrow>
          <h2 className={`${h2} text-white`}>Vous êtes coach sportif ? Remplissez votre agenda, sans commission.</h2>
          <ul className="mt-12 grid overflow-hidden rounded-[12px] border border-[#2e2c29] sm:grid-cols-2 lg:grid-cols-4">
            {PRO_FACTS.map((fact) => (
              <li
                key={fact.value}
                className="flex flex-col gap-3 border-[#2e2c29] p-8 not-first:border-t sm:nth-2:border-t-0 sm:even:border-l lg:not-first:border-t-0 lg:not-first:border-l"
              >
                <span className="text-[44px] leading-none font-normal tracking-[-0.02em] text-white">{fact.value}</span>
                <span className="text-base leading-normal text-[#d6d1c8]">{fact.text}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/devenir-coach"
            className="mt-12 inline-block rounded-[8px] bg-white px-6 py-[14px] text-[15px] font-semibold text-ink hover:bg-linen"
          >
            Découvrir TrainIT Pro
          </Link>
        </div>
      </section>

      <section className={`${wrap} py-[120px]`}>
        <Eyebrow>PARTOUT À BORDEAUX</Eyebrow>
        <h2 className={h2}>Trouvez votre coach sportif dans votre quartier</h2>
        <div className="mt-12 grid gap-10 sm:grid-cols-3 lg:grid-cols-5">
          {LOCAL.map((column) => (
            <div key={column.slug}>
              <h3 className="text-[17px] font-semibold">{column.label}</h3>
              <p className="mt-1 min-h-11 text-[15px] text-muted">{column.title} à Bordeaux</p>
              <ul className="mt-4 flex flex-col gap-2.5 text-[15px] text-body">
                {QUARTIERS.map((quartier) => (
                  <li key={quartier}>
                    <Link
                      href={`/coachs?sport=${column.slug}&lieu=${encodeURIComponent(quartier)}`}
                      aria-label={`${column.label} ${quartier}`}
                      className="hover:text-ink hover:underline"
                    >
                      {quartier}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
