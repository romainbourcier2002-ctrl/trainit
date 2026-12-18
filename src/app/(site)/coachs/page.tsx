import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CoachCard } from "@/components/coach-card";
import { SearchForm } from "@/components/search-form";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/cn";
import { SPORTS, sportLabel } from "@/lib/content/sports";
import { searchCoaches } from "@/lib/data/coaches";

export const metadata: Metadata = {
  title: "Trouver un coach sportif à Bordeaux",
  description:
    "Comparez les coachs sportifs diplômés de Bordeaux par sport, quartier et tarif, puis réservez en ligne.",
};

export default function CoachsPage({ searchParams }: PageProps<"/coachs">) {
  return (
    <>
      <section className="border-b border-line bg-linen">
        <Container className="py-10">
          <h1 className="text-[32px] font-semibold sm:text-[40px]">Coachs sportifs à Bordeaux</h1>
          <Suspense fallback={<SearchForm className="mt-6 max-w-[760px]" />}>
            <SearchWithParams searchParams={searchParams} />
          </Suspense>
        </Container>
      </section>
      <Container className="py-10">
        <Suspense fallback={<ResultsSkeleton />}>
          <Results searchParams={searchParams} />
        </Suspense>
      </Container>
    </>
  );
}

async function readFilters(searchParams: PageProps<"/coachs">["searchParams"]) {
  const params = await searchParams;
  return {
    sport: typeof params.sport === "string" && params.sport ? params.sport : undefined,
    place: typeof params.lieu === "string" && params.lieu.trim() ? params.lieu.trim() : undefined,
  };
}

async function SearchWithParams({ searchParams }: Pick<PageProps<"/coachs">, "searchParams">) {
  const { sport, place } = await readFilters(searchParams);
  return <SearchForm defaultSport={sport} defaultPlace={place} className="mt-6 max-w-[760px]" />;
}

async function Results({ searchParams }: Pick<PageProps<"/coachs">, "searchParams">) {
  const { sport, place } = await readFilters(searchParams);
  const coaches = await searchCoaches({ sport, place });

  return (
    <>
      <nav aria-label="Filtrer par sport" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0">
        <Chip href="/coachs" active={!sport}>
          Tous les sports
        </Chip>
        {SPORTS.map((s) => (
          <Chip key={s.slug} href={`/coachs?sport=${s.slug}`} active={sport === s.slug}>
            {s.label}
          </Chip>
        ))}
      </nav>

      <p className="mt-8 text-[15px] text-muted">
        {coaches.length} coach{coaches.length > 1 ? "s" : ""}
        {sport ? ` en ${sportLabel(sport).toLowerCase()}` : ""}
        {place ? ` · ${place}` : ""}
      </p>

      {coaches.length ? (
        <div className="mt-4 grid gap-4">
          {coaches.map((coach) => (
            <CoachCard key={coach.id} coach={coach} />
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-[12px] border border-line px-6 py-16 text-center">
          <p className="text-2xl font-semibold">Les premiers coachs arrivent bientôt.</p>
          <p className="mx-auto mt-3 max-w-md leading-relaxed text-body">
            TrainIT ouvre à Bordeaux. Créez votre compte pour être prévenu dès qu&apos;un coach est disponible
            près de chez vous.
          </p>
          <ButtonLink href="/inscription" className="mt-8">
            Créer mon compte
          </ButtonLink>
        </div>
      )}
    </>
  );
}

function Chip({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "shrink-0 rounded-[8px] border px-4 py-2 text-sm whitespace-nowrap transition-colors",
        active ? "border-ink bg-ink text-white" : "border-line-strong text-ink hover:border-ink",
      )}
    >
      {children}
    </Link>
  );
}

function ResultsSkeleton() {
  return (
    <div className="mt-16 grid gap-4" aria-busy>
      {Array.from({ length: 3 }, (_, i) => (
        <div key={i} className="h-52 animate-pulse rounded-[12px] bg-linen" />
      ))}
    </div>
  );
}
