import { Search } from "lucide-react";
import { PLACES, SPORTS } from "@/lib/content/sports";
import { cn } from "@/lib/cn";

/**
 * Planity-style search: "Quel sport ?" / "Où ?" with autocomplete.
 * A plain GET form with native suggestions, so it works without JavaScript.
 */
export function SearchForm({
  defaultSport,
  defaultPlace,
  className,
  size = "lg",
}: {
  defaultSport?: string;
  defaultPlace?: string;
  className?: string;
  size?: "md" | "lg";
}) {
  const tall = size === "lg" ? "min-h-[72px]" : "min-h-[60px]";
  return (
    <form
      action="/coachs"
      role="search"
      className={cn(
        "grid overflow-hidden rounded-[12px] border border-line-strong bg-white shadow-[0_8px_24px_rgb(20_20_20/0.06)] sm:grid-cols-[1fr_1fr_auto]",
        className,
      )}
    >
      <label className={cn("flex flex-col justify-center gap-0.5 border-b border-line px-5 py-2.5 sm:border-r sm:border-b-0", tall)}>
        <span className="text-xs font-semibold text-ink">Quel sport ?</span>
        <input
          name="sport"
          list="sports-suggestions"
          defaultValue={defaultSport}
          autoComplete="off"
          placeholder="Musculation, yoga…"
          className="bg-transparent text-[15px] text-ink placeholder:text-muted focus:outline-none"
        />
        <datalist id="sports-suggestions">
          {SPORTS.map((sport) => (
            <option key={sport.slug} value={sport.label} />
          ))}
        </datalist>
      </label>
      <label className={cn("flex flex-col justify-center gap-0.5 px-5 py-2.5", tall)}>
        <span className="text-xs font-semibold text-ink">Où ?</span>
        <input
          name="lieu"
          list="places-suggestions"
          defaultValue={defaultPlace}
          autoComplete="off"
          placeholder="Quartier ou ville"
          className="bg-transparent text-[15px] text-ink placeholder:text-muted focus:outline-none"
        />
        <datalist id="places-suggestions">
          {PLACES.map((place) => (
            <option key={place} value={place} />
          ))}
        </datalist>
      </label>
      <div className="p-2">
        <button
          type="submit"
          className="flex h-full min-h-12 w-full items-center justify-center gap-2 rounded-[8px] bg-action px-7 text-[15px] font-semibold text-white transition-colors hover:bg-action-hover"
        >
          <Search className="size-4" strokeWidth={2} aria-hidden />
          Rechercher
        </button>
      </div>
    </form>
  );
}
