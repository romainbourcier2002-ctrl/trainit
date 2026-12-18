import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CoachCard } from "@/components/coach-card";
import { DemoNotice } from "@/components/demo-notice";
import { SearchForm } from "@/components/search-form";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/cn";
import { AREAS, findSport, sportLabel } from "@/lib/content/sports";
import { isDemoMode, searchCoaches } from "@/lib/data/coaches";
import { parseFilters } from "@/lib/data/filters";
import type { SearchFilters } from "@/lib/data/types";
import { parisDay } from "@/lib/time/paris";

export const metadata: Metadata = {
  title: "Trouver un coach sportif à Bordeaux",
  description:
    "Comparez les coachs sportifs diplômés de Bordeaux par sport, quartier, disponibilité et tarif, puis réservez un créneau en ligne.",
};

type Params = PageProps<"/coachs">["searchParams"];

async function readFilters(searchParams: Params): Promise<SearchFilters> {
  const filters = parseFilters(await searchParams);
  return { ...filters, sport: findSport(filters.sport) };
}

export default function CoachsPage({ searchParams }: PageProps<"/coachs">) {
  return (
    <>
      <section className="border-b border-line bg-linen">
        <Container className="py-8">
          <Suspense fallback={<SearchForm size="md" className="max-w-[820px]" />}>
            <SearchWithParams searchParams={searchParams} />
          </Suspense>
        </Container>
      </section>
      <Suspense fallback={<ResultsSkeleton />}>
        <Results searchParams={searchParams} />
      </Suspense>
    </>
  );
}

async function SearchWithParams({ searchParams }: { searchParams: Params }) {
  const filters = await readFilters(searchParams);
  return (
    <SearchForm
      size="md"
      defaultSport={filters.sport ? sportLabel(filters.sport) : undefined}
      defaultPlace={filters.place}
      className="max-w-[820px]"
    />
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

async function Results({ searchParams }: { searchParams: Params }) {
  const filters = await readFilters(searchParams);
  const coaches = await searchCoaches(filters);
  const today = parisDay(new Date());

  const title = [
    filters.sport ? `Coachs ${sportLabel(filters.sport).toLowerCase()}` : "Coachs sportifs",
    filters.place ? `à ${filters.place}` : "à Bordeaux",
  ].join(" ");

  return (
    <Container className="py-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[32px] font-semibold">{title}</h1>
          <p className="mt-1 text-[15px] text-muted">
            {coaches.length} coach{coaches.length > 1 ? "s" : ""} disponible{coaches.length > 1 ? "s" : ""}
          </p>
        </div>
        <SortLinks filters={filters} />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-line py-4">
        <FilterGroup label="Format">
          <Chip href={hrefWith(filters, { format: undefined })} active={!filters.format}>Tous</Chip>
          <Chip href={hrefWith(filters, { format: "presentiel" })} active={filters.format === "presentiel"}>Présentiel</Chip>
          <Chip href={hrefWith(filters, { format: "visio" })} active={filters.format === "visio"}>Visio</Chip>
        </FilterGroup>
        <FilterGroup label="Disponible">
          <Chip href={hrefWith(filters, { quand: undefined })} active={!filters.when}>Quand vous voulez</Chip>
          <Chip href={hrefWith(filters, { quand: "aujourdhui" })} active={filters.when === "aujourdhui"}>Aujourd&apos;hui</Chip>
          <Chip href={hrefWith(filters, { quand: "semaine" })} active={filters.when === "semaine"}>Cette semaine</Chip>
          <Chip href={hrefWith(filters, { quand: "weekend" })} active={filters.when === "weekend"}>Ce week-end</Chip>
        </FilterGroup>
        <FilterGroup label="Budget">
          <Chip href={hrefWith(filters, { budget: undefined })} active={!filters.budget}>Tous</Chip>
          <Chip href={hrefWith(filters, { budget: "35" })} active={filters.budget === 35}>Jusqu&apos;à 35 €</Chip>
          <Chip href={hrefWith(filters, { budget: "50" })} active={filters.budget === 50}>Jusqu&apos;à 50 €</Chip>
        </FilterGroup>
      </div>

      {isDemoMode() ? <DemoNotice className="mt-6" /> : null}

      <div className="mt-6 grid gap-8 xl:grid-cols-[minmax(0,1fr)_300px]">
        {coaches.length ? (
          <div className="grid content-start gap-4">
            {coaches.map((coach) => (
              <CoachCard key={coach.id} coach={coach} today={today} />
            ))}
          </div>
        ) : (
          <div className="rounded-[12px] border border-line px-6 py-16 text-center">
            <p className="text-2xl font-semibold">Aucun coach ne correspond à cette recherche.</p>
            <p className="mx-auto mt-3 max-w-md leading-relaxed text-body">
              Élargissez le quartier ou la période. De nouveaux coachs rejoignent TrainIT chaque semaine.
            </p>
            <ButtonLink href="/coachs" className="mt-8">
              Voir tous les coachs
            </ButtonLink>
          </div>
        )}
        <AreasPanel filters={filters} coaches={coaches.map((coach) => coach.neighborhood)} />
      </div>
    </Container>
  );
}

/**
 * Areas panel in place of a street map: coaches who come to your home only
 * show their area, never an address. A real map can replace it later.
 */
function AreasPanel({ filters, coaches }: { filters: SearchFilters; coaches: (string | null)[] }) {
  return (
    <aside className="hidden self-start rounded-[12px] border border-line bg-linen p-5 xl:sticky xl:top-24 xl:block">
      <h2 className="text-[15px] font-semibold">Par quartier</h2>
      <ul className="mt-3 grid gap-1">
        <li>
          <Link
            href={hrefWith(filters, { lieu: undefined })}
            className={cn(
              "flex justify-between rounded-[8px] px-3 py-2 text-sm hover:bg-white",
              !filters.place && "bg-white font-semibold",
            )}
          >
            Tout Bordeaux
          </Link>
        </li>
        {AREAS.map((area) => {
          const count = coaches.filter((name) => name === area).length;
          const active = filters.place?.toLowerCase() === area.toLowerCase();
          return (
            <li key={area}>
              <Link
                href={hrefWith(filters, { lieu: area })}
                className={cn(
                  "flex justify-between rounded-[8px] px-3 py-2 text-sm hover:bg-white",
                  active && "bg-white font-semibold",
                )}
              >
                {area}
                {count ? <span className="text-muted">{count}</span> : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

function SortLinks({ filters }: { filters: SearchFilters }) {
  const sort = filters.sort ?? "disponibilite";
  const options = [
    { value: "disponibilite", label: "Les plus disponibles" },
    { value: "note", label: "Les mieux notés" },
    { value: "prix", label: "Prix croissant" },
  ];
  return (
    <nav aria-label="Trier" className="flex items-center gap-1 text-sm">
      <span className="mr-2 text-muted">Trier :</span>
      {options.map((option) => (
        <Link
          key={option.value}
          href={hrefWith(filters, { tri: option.value === "disponibilite" ? undefined : option.value })}
          aria-current={sort === option.value ? "true" : undefined}
          className={cn(
            "rounded-[8px] px-3 py-1.5",
            sort === option.value ? "bg-linen font-semibold text-ink" : "text-body hover:text-ink",
          )}
        >
          {option.label}
        </Link>
      ))}
    </nav>
  );
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      <span className="mr-1 text-sm font-semibold text-ink">{label}</span>
      {children}
    </div>
  );
}

function Chip({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={active ? "true" : undefined}
      className={cn(
        "shrink-0 rounded-full border px-3.5 py-1.5 text-sm whitespace-nowrap transition-colors",
        active ? "border-ink bg-linen font-semibold text-ink" : "border-line-strong text-body hover:border-ink",
      )}
    >
      {children}
    </Link>
  );
}

function ResultsSkeleton() {
  return (
    <Container className="grid gap-4 py-8" aria-busy>
      {Array.from({ length: 3 }, (_, index) => (
        <div key={index} className="h-52 animate-pulse rounded-[12px] bg-linen" />
      ))}
    </Container>
  );
}
