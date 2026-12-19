"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { PLACES, SPORTS, sportLabel } from "@/lib/content/sports";
import { Logo } from "./logo";

type Search = { mode: "results" | "profile"; sport?: string; place?: string; when?: string };

const WHEN_OPTIONS = [
  { value: "", label: "Quand vous voulez" },
  { value: "aujourdhui", label: "Aujourd'hui" },
  { value: "semaine", label: "Cette semaine" },
  { value: "weekend", label: "Ce week-end" },
];

export function LiveHeaderBar() {
  const pathname = usePathname();
  const params = useSearchParams();
  if (pathname === "/coachs") {
    const sport = params.get("sport") ?? undefined;
    return (
      <HeaderBar
        wide
        search={{
          mode: "results",
          sport: sport ? sportLabel(sport) : undefined,
          place: params.get("lieu") ?? undefined,
          when: params.get("quand") ?? undefined,
        }}
      />
    );
  }
  if (pathname.startsWith("/coachs/")) return <HeaderBar search={{ mode: "profile" }} />;
  return <HeaderBar />;
}

export function HeaderBar({ search, wide }: { search?: Search; wide?: boolean }) {
  return (
    <div
      className={cn(
        "mx-auto flex min-h-[72px] items-center gap-6 px-5 py-3 sm:px-10",
        wide ? "max-w-none" : "max-w-[1280px]",
      )}
    >
      <Logo />
      {search ? <HeaderSearch {...search} /> : null}
      <span className="flex-1" />
      <Link href="/devenir-coach" className="hidden text-sm font-medium underline-offset-4 hover:underline md:inline">
        Vous êtes coach ?
      </Link>
      <Link href="/connexion" className={buttonClass("ink", "sm", "hidden h-11 px-[18px] sm:inline-flex")}>
        Se connecter
      </Link>
      <details className="group relative sm:hidden">
        <summary
          aria-label="Menu"
          className="grid size-10 cursor-pointer list-none place-items-center rounded-[8px] hover:bg-linen [&::-webkit-details-marker]:hidden"
        >
          <Menu className="size-5" strokeWidth={1.5} />
        </summary>
        <nav className="absolute top-12 right-0 w-64 rounded-[12px] border border-line bg-white p-2 shadow-[0_8px_24px_rgb(0_0_0/0.08)]">
          {[
            { href: "/coachs", label: "Trouver un coach" },
            { href: "/devenir-coach", label: "Vous êtes coach ?" },
            { href: "/connexion", label: "Se connecter" },
          ].map((item) => (
            <Link key={item.href} href={item.href} className="block rounded-[8px] px-4 py-3 text-[15px] hover:bg-linen">
              {item.label}
            </Link>
          ))}
        </nav>
      </details>
    </div>
  );
}

const fieldLabel = "flex min-w-0 flex-1 basis-0 flex-col px-3.5 py-1.5";
const fieldInput = "w-full bg-transparent p-0 text-sm text-ink placeholder:text-muted focus:outline-none";

function HeaderSearch({ mode, sport, place, when }: Search) {
  return (
    <form
      action="/coachs"
      role="search"
      // Remounts when the URL changes, so the fields show the new search.
      key={`${sport}|${place}|${when}`}
      className={cn(
        "hidden flex-nowrap rounded-[10px] border border-line-strong p-1 lg:flex",
        mode === "results" ? "max-w-[640px] flex-[1_1_520px]" : "flex-[0_1_560px]",
      )}
    >
      <label className={fieldLabel}>
        <span className="text-[11px] font-semibold">Quoi</span>
        <input
          name="sport"
          list="header-sports"
          defaultValue={sport}
          autoComplete="off"
          placeholder="Spécialité, coach"
          className={fieldInput}
        />
        <datalist id="header-sports">
          {SPORTS.map((item) => (
            <option key={item.slug} value={item.label} />
          ))}
        </datalist>
      </label>
      <label className={cn(fieldLabel, "border-l border-line")}>
        <span className="text-[11px] font-semibold">Où</span>
        <input
          name="lieu"
          list="header-places"
          defaultValue={place}
          autoComplete="off"
          placeholder="Quartier, ville"
          className={fieldInput}
        />
        <datalist id="header-places">
          {PLACES.map((item) => (
            <option key={item} value={item} />
          ))}
        </datalist>
      </label>
      {mode === "results" ? (
        <label className={cn(fieldLabel, "border-l border-line")}>
          <span className="text-[11px] font-semibold">Quand</span>
          <select name="quand" defaultValue={when ?? ""} className={cn(fieldInput, "-ml-1 cursor-pointer appearance-none")}>
            {WHEN_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      <button type="submit" className={buttonClass("ink", "sm", "h-11 shrink-0 rounded-[7px] px-[18px]")}>
        Rechercher
      </button>
    </form>
  );
}
