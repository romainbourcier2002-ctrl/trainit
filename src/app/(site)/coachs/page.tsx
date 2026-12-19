import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CoachCard } from "@/components/coach-card";
import { DemoNotice } from "@/components/demo-notice";
import { ResultsHighlight } from "@/components/results-highlight";
import { ResultsMap } from "@/components/results-map";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { findSport, sportLabel } from "@/lib/content/sports";
import { isDemoMode, searchCoaches } from "@/lib/data/coaches";
import { parseFilters } from "@/lib/data/filters";
import type { SearchFilters } from "@/lib/data/types";
import { parisDay } from "@/lib/time/paris";

export const metadata: Metadata = {
  title: "Trouver un coach sportif à Bordeaux",
  description:
    "Comparez les coachs sportifs diplômés de Bordeaux par spécialité, quartier, disponibilité et prix, puis réservez un créneau en ligne.",
};

type Params = PageProps<"/coachs">["searchParams"];

async function readFilters(searchParams: Params): Promise<SearchFilters> {
  const filters = parseFilters(await searchParams);
  return { ...filters, sport: findSport(filters.sport) };
}

export default function CoachsPage({ searchParams }: PageProps<"/coachs">) {
  return (
    <Suspense fallback={<ResultsSkeleton />}>
      <Results searchParams={searchParams} />
    </Suspense>
  );
}

/** Builds a /coachs URL keeping every filter except the ones overridden. */
function hrefWith(filters: SearchFilters, change: Partial<Record<string, string | undefined>>) {
  const current: Record<string, string | undefined> = {
    sport: filters.sport,
    lieu: filters.place,
    format: filters.format,
    quand: filters.when,
    budget: filters.budget ? String(filters.budget) : undefined,
    tri: filters.sort,
  };
  const merged = { ...current, ...change };
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(merged)) if (value) query.set(key, value);
  const text = query.toString();
  return text ? `/coachs?${text}` : "/coachs";
}

const FORMAT_CHIPS = [
  { value: "domicile", label: "À domicile" },
  { value: "salle", label: "En salle" },
  { value: "exterieur", label: "En extérieur" },
  { value: "visio", label: "Visio" },
] as const;

async function Results({ searchParams }: { searchParams: Params }) {
  const filters = await readFilters(searchParams);
  const coaches = await searchCoaches(filters);
  const today = parisDay(new Date());
  const place = filters.place ?? "Bordeaux";
  const sport = filters.sport ? sportLabel(filters.sport) : null;
  const title = sport ? `Coachs de ${sport.toLowerCase()} à ${place}` : `Coachs sportifs à ${place}`;

  return (
    <ResultsHighlight first={coaches[0]?.id}>
      <div className="max-w-[860px] min-w-0 flex-[999_1_620px] px-5 pt-6 pb-12 sm:px-10">
        <nav aria-label="Fil d'Ariane" className="text-[13px] text-muted">
          <Link href="/" className="underline">
            Accueil
          </Link>
          {" › "}
          {sport ? (
            <Link href={hrefWith({}, { lieu: filters.place })} className="underline">
              {place}
            </Link>
          ) : (
            place
          )}
          {sport ? ` › ${sport}` : ""}
        </nav>
        <div className="mt-2 mb-[18px] flex flex-wrap items-baseline justify-between gap-3">
          <h1 className="text-[28px] leading-tight font-medium tracking-[-0.015em]">{title}</h1>
          <span className="text-sm text-muted">
            {coaches.length} coach{coaches.length > 1 ? "s" : ""} disponible{coaches.length > 1 ? "s" : ""}
          </span>
        </div>

        <div className="mb-5 flex flex-wrap items-center gap-2">
          <FiltersMenu filters={filters} />
          {FORMAT_CHIPS.map((chip) => (
            <Chip
              key={chip.value}
              href={hrefWith(filters, { format: filters.format === chip.value ? undefined : chip.value })}
              active={filters.format === chip.value}
            >
              {chip.label}
            </Chip>
          ))}
          <Chip
            href={hrefWith(filters, { quand: filters.when === "aujourdhui" ? undefined : "aujourdhui" })}
            active={filters.when === "aujourdhui"}
          >
            Aujourd&apos;hui
          </Chip>
          <span className="flex-1" />
          <SortMenu filters={filters} />
        </div>

        {isDemoMode() ? <DemoNotice className="mb-4" /> : null}

        {coaches.length ? (
          <div className="flex flex-col gap-3.5">
            {coaches.map((coach) => (
              <CoachCard key={coach.id} coach={coach} today={today} />
            ))}
          </div>
        ) : (
          <div className="rounded-[12px] border border-line px-6 py-16 text-center">
            <p className="text-2xl font-medium">Aucun coach ne correspond à cette recherche.</p>
            <p className="mx-auto mt-3 max-w-md text-body">
              Élargissez le quartier ou la période. De nouveaux coachs rejoignent TrainIT chaque semaine.
            </p>
            <ButtonLink href="/coachs" variant="ink" className="mt-8">
              Voir tous les coachs
            </ButtonLink>
          </div>
        )}
      </div>
      <aside
        aria-label="Carte des coachs"
        className="sticky top-[73px] hidden h-[calc(100vh-73px)] min-w-0 flex-[1_1_420px] self-start lg:block"
      >
        <ResultsMap coaches={coaches} />
      </aside>
    </ResultsHighlight>
  );
}

const chipClass = (active: boolean) =>
  cn(
    "inline-flex min-h-10 items-center rounded-full border px-3.5 text-sm whitespace-nowrap transition-colors",
    active ? "border-ink bg-ink font-semibold text-white" : "border-line-strong bg-white text-ink hover:border-ink",
  );

function Chip({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link href={href} scroll={false} aria-current={active ? "true" : undefined} className={chipClass(active)}>
      {children}
    </Link>
  );
}

const popover =
  "absolute top-12 z-20 w-72 rounded-[12px] border border-line bg-white p-4 shadow-[0_12px_32px_rgb(20_20_20/0.12)]";

function FiltersMenu({ filters }: { filters: SearchFilters }) {
  const count = [filters.budget, filters.when && filters.when !== "aujourdhui"].filter(Boolean).length;
  const option = (label: string, href: string, active: boolean) => (
    <Link
      href={href}
      scroll={false}
      aria-current={active ? "true" : undefined}
      className={cn("rounded-[8px] px-3 py-2 text-sm hover:bg-linen", active && "bg-linen font-semibold")}
    >
      {label}
    </Link>
  );
  return (
    <details className="relative">
      <summary className="flex min-h-10 cursor-pointer list-none items-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-white [&::-webkit-details-marker]:hidden">
        <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
          <path d="M4 6h16M7 12h10M10 18h4" />
        </svg>
        Filtres{count ? ` (${count})` : ""}
      </summary>
      <div className={cn(popover, "left-0 flex flex-col gap-4")}>
        <div className="flex flex-col">
          <p className="mb-1 text-[13px] font-semibold">Quand</p>
          {option("Quand vous voulez", hrefWith(filters, { quand: undefined }), !filters.when)}
          {option("Aujourd'hui", hrefWith(filters, { quand: "aujourdhui" }), filters.when === "aujourdhui")}
          {option("Cette semaine", hrefWith(filters, { quand: "semaine" }), filters.when === "semaine")}
          {option("Ce week-end", hrefWith(filters, { quand: "weekend" }), filters.when === "weekend")}
        </div>
        <div className="flex flex-col">
          <p className="mb-1 text-[13px] font-semibold">Prix d&apos;une séance</p>
          {option("Tous les prix", hrefWith(filters, { budget: undefined }), !filters.budget)}
          {option("Jusqu'à 35 €", hrefWith(filters, { budget: "35" }), filters.budget === 35)}
          {option("Jusqu'à 50 €", hrefWith(filters, { budget: "50" }), filters.budget === 50)}
        </div>
        <Link href={hrefWith({ sport: filters.sport, place: filters.place }, {})} className="text-sm font-medium underline">
          Effacer les filtres
        </Link>
      </div>
    </details>
  );
}

const SORTS = [
  { value: "disponibilite", label: "disponibilité" },
  { value: "note", label: "note" },
  { value: "prix", label: "prix" },
] as const;

function SortMenu({ filters }: { filters: SearchFilters }) {
  const sort = filters.sort ?? "disponibilite";
  const current = SORTS.find((option) => option.value === sort)!;
  return (
    <details className="relative">
      <summary className="cursor-pointer list-none text-sm whitespace-nowrap [&::-webkit-details-marker]:hidden">
        Trier par <b>{current.label}</b> ▾
      </summary>
      <div className={cn(popover, "right-0 flex w-56 flex-col p-2")}>
        {SORTS.map((option) => (
          <Link
            key={option.value}
            href={hrefWith(filters, { tri: option.value === "disponibilite" ? undefined : option.value })}
            scroll={false}
            aria-current={sort === option.value ? "true" : undefined}
            className={cn("rounded-[8px] px-3 py-2 text-sm hover:bg-linen", sort === option.value && "bg-linen font-semibold")}
          >
            Par {option.label}
          </Link>
        ))}
      </div>
    </details>
  );
}

function ResultsSkeleton() {
  return (
    <div className="flex flex-col gap-3.5 px-5 py-8 sm:px-10 lg:max-w-[860px]" aria-busy>
      {Array.from({ length: 3 }, (_, index) => (
        <div key={index} className="h-[200px] animate-pulse rounded-[12px] bg-linen" />
      ))}
    </div>
  );
}
