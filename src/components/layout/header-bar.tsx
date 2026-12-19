"use client";

import { Menu, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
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

/** Shortcuts to the main specialities, as Planity lists its trades. */
const SHORTCUTS = [
  { slug: "renforcement", label: "Renforcement" },
  { slug: "remise-en-forme", label: "Remise en forme" },
  { slug: "course-a-pied", label: "Running" },
  { slug: "yoga", label: "Yoga" },
  { slug: "boxe", label: "Boxe" },
  { slug: "pilates", label: "Pilates" },
];

export function LiveHeader() {
  const pathname = usePathname();
  const params = useSearchParams();
  const home = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (!home) return;
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [home]);

  if (home) {
    return (
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-200",
          scrolled ? "border-b border-line bg-white" : "bg-transparent",
        )}
      >
        <HeaderBar onPhoto={!scrolled} />
      </header>
    );
  }

  let search: Search | undefined;
  if (pathname === "/coachs") {
    const sport = params.get("sport") ?? undefined;
    search = {
      mode: "results",
      sport: sport ? sportLabel(sport) : undefined,
      place: params.get("lieu") ?? undefined,
      when: params.get("quand") ?? undefined,
    };
  } else if (pathname.startsWith("/coachs/")) {
    search = { mode: "profile" };
  }
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <HeaderBar search={search} wide={search?.mode === "results"} />
    </header>
  );
}

export function HeaderBar({ search, wide, onPhoto }: { search?: Search; wide?: boolean; onPhoto?: boolean }) {
  return (
    <div
      className={cn(
        "mx-auto flex min-h-[72px] items-center gap-6 px-5 py-3 sm:px-10 lg:gap-10",
        wide ? "max-w-none" : "max-w-[1280px]",
        onPhoto && "min-h-20",
      )}
    >
      <Logo tone={onPhoto ? "light" : "dark"} />
      {search ? (
        <HeaderSearch {...search} />
      ) : (
        <nav aria-label="Spécialités" className="hidden items-center gap-[26px] lg:flex">
          {SHORTCUTS.map((item) => (
            <Link
              key={item.slug}
              href={`/coachs?sport=${item.slug}`}
              className={cn("text-[15px] underline-offset-4 hover:underline", onPhoto ? "text-white" : "text-ink")}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
      <span className="flex-1" />
      <Link
        href="/devenir-coach"
        className={cn(
          "hidden h-11 items-center rounded-[8px] px-4 text-sm font-semibold transition-colors md:inline-flex",
          onPhoto ? "bg-white/90 text-ink hover:bg-white" : "bg-linen text-ink hover:bg-stone",
        )}
      >
        Je suis coach
      </Link>
      <Link href="/connexion" className={buttonClass("ink", "sm", "hidden h-11 px-4 sm:inline-flex")}>
        <UserRound className="size-4" strokeWidth={1.8} aria-hidden />
        Mon compte
      </Link>
      <details className="group relative sm:hidden">
        <summary
          aria-label="Menu"
          className={cn(
            "grid size-10 cursor-pointer list-none place-items-center rounded-[8px] [&::-webkit-details-marker]:hidden",
            onPhoto ? "text-white hover:bg-white/10" : "hover:bg-linen",
          )}
        >
          <Menu className="size-5" strokeWidth={1.5} />
        </summary>
        <nav className="absolute top-12 right-0 w-64 rounded-[12px] border border-line bg-white p-2 shadow-[0_8px_24px_rgb(0_0_0/0.08)]">
          {[
            ...SHORTCUTS.map((item) => ({ href: `/coachs?sport=${item.slug}`, label: item.label })),
            { href: "/devenir-coach", label: "Je suis coach" },
            { href: "/connexion", label: "Mon compte" },
          ].map((item) => (
            <Link key={item.href} href={item.href} className="block rounded-[8px] px-4 py-3 text-[15px] text-ink hover:bg-linen">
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
