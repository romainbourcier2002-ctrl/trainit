import { BellRing } from "lucide-react";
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
    "Compare les coachs sportifs diplômés de Bordeaux par sport, quartier et tarif, puis réserve en ligne.",
};

export default function CoachsPage({ searchParams }: PageProps<"/coachs">) {
  return (
    <>
      <section className="px-3 pt-3">
        <div className="grain rounded-5xl bg-ink text-white">
          <Container className="py-14 sm:py-20">
            <h1 className="font-display text-5xl leading-[0.95] font-extrabold sm:text-7xl">
              Trouve <span className="text-lime">ton</span> coach.
            </h1>
            <p className="mt-4 text-lg text-white/70">Uniquement des coachs aux diplômes vérifiés, à Bordeaux et alentours.</p>
            <Suspense fallback={<SearchForm tone="dark" className="mt-8 max-w-3xl" />}>
              <SearchWithParams searchParams={searchParams} />
            </Suspense>
          </Container>
        </div>
      </section>
      <Container className="py-12">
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
  return <SearchForm tone="dark" defaultSport={sport} defaultPlace={place} className="mt-8 max-w-3xl" />;
}

async function Results({ searchParams }: Pick<PageProps<"/coachs">, "searchParams">) {
  const { sport, place } = await readFilters(searchParams);
  const coaches = await searchCoaches({ sport, place });

  return (
    <>
      <nav aria-label="Filtrer par sport" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2">
        <Chip href="/coachs" active={!sport}>
          Tous
        </Chip>
        {SPORTS.map((s) => (
          <Chip key={s.slug} href={`/coachs?sport=${s.slug}`} active={sport === s.slug}>
            {s.emoji} {s.label}
          </Chip>
        ))}
      </nav>

      <p className="mt-8 text-sm font-medium text-muted">
        {coaches.length} coach{coaches.length > 1 ? "s" : ""}
        {sport ? ` · ${sportLabel(sport)}` : ""}
        {place ? ` · ${place}` : ""}
      </p>

      {coaches.length ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {coaches.map((coach) => (
            <CoachCard key={coach.id} coach={coach} />
          ))}
        </div>
      ) : (
        <div className="mt-4 flex flex-col items-center rounded-5xl bg-card px-6 py-16 text-center ring-1 ring-line">
          <span className="grid size-14 place-items-center rounded-2xl bg-lime">
            <BellRing className="size-6" aria-hidden />
          </span>
          <p className="mt-6 font-display text-3xl font-extrabold">Les premiers coachs arrivent.</p>
          <p className="mt-3 max-w-md text-muted">
            TrainIT ouvre à Bordeaux. Crée ton compte pour être prévenu dès qu&apos;un coach est disponible près
            de chez toi.
          </p>
          <ButtonLink href="/inscription" size="lg" className="mt-8">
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
        "shrink-0 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition",
        active ? "bg-ink text-white" : "bg-card ring-1 ring-line hover:ring-ink",
      )}
    >
      {children}
    </Link>
  );
}

function ResultsSkeleton() {
  return (
    <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-busy>
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className="h-56 animate-pulse rounded-4xl bg-card" />
      ))}
    </div>
  );
}
