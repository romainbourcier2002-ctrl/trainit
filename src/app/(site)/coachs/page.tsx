import type { Metadata } from "next";
import { Suspense } from "react";
import { CoachCard } from "@/components/coach-card";
import { SearchForm } from "@/components/search-form";
import { Container } from "@/components/ui/container";
import { sportLabel } from "@/lib/content/sports";
import { searchCoaches } from "@/lib/data/coaches";

export const metadata: Metadata = {
  title: "Trouver un coach sportif à Bordeaux",
  description:
    "Comparez les coachs sportifs diplômés de Bordeaux par sport, quartier et tarif, puis réservez en ligne.",
};

export default function CoachsPage({ searchParams }: PageProps<"/coachs">) {
  return (
    <Container className="py-12">
      <h1 className="text-3xl font-bold tracking-tight">Trouver un coach</h1>
      <p className="mt-2 text-muted">Des coachs aux diplômes vérifiés, à Bordeaux et alentours.</p>
      <Suspense fallback={<ResultsSkeleton />}>
        <Results searchParams={searchParams} />
      </Suspense>
    </Container>
  );
}

async function Results({ searchParams }: Pick<PageProps<"/coachs">, "searchParams">) {
  const params = await searchParams;
  const sport = typeof params.sport === "string" ? params.sport : undefined;
  const place = typeof params.lieu === "string" ? params.lieu.trim() : undefined;
  const coaches = await searchCoaches({ sport, place });

  return (
    <>
      <SearchForm defaultSport={sport} defaultPlace={place} className="mt-8" />
      <p className="mt-8 text-sm text-muted">
        {coaches.length} coach{coaches.length > 1 ? "s" : ""}
        {sport ? ` en ${sportLabel(sport).toLowerCase()}` : ""}
      </p>
      {coaches.length ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {coaches.map((coach) => (
            <CoachCard key={coach.id} coach={coach} />
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-2xl border border-dashed border-line p-10 text-center">
          <p className="font-semibold">Les premiers coachs arrivent bientôt.</p>
          <p className="mt-2 text-sm text-muted">
            TrainIT ouvre à Bordeaux. Revenez très vite, ou parlez-en à votre coach !
          </p>
        </div>
      )}
    </>
  );
}

function ResultsSkeleton() {
  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-busy>
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className="h-40 animate-pulse rounded-2xl bg-surface" />
      ))}
    </div>
  );
}
