import { PLACES, SPORTS } from "@/lib/content/sports";
import { cn } from "@/lib/cn";

/**
 * Home search, as on Planity: what, where, and a black button.
 * A plain GET form with native suggestions, so it works without JavaScript.
 */
export function SearchForm({ className }: { className?: string }) {
  const field = "flex flex-1 flex-col gap-1 px-5 py-2.5";
  const input = "w-full bg-transparent p-0 text-base text-ink placeholder:text-muted focus:outline-none";
  return (
    <form
      action="/coachs"
      role="search"
      className={cn(
        "flex flex-wrap rounded-[12px] bg-white p-2.5 shadow-[0_10px_30px_rgb(0_0_0/0.18)] sm:flex-nowrap",
        className,
      )}
    >
      <label className={cn(field, "basis-[260px] sm:flex-[1.5]")}>
        <span className="text-[13px] text-muted">Que cherchez-vous ?</span>
        <input
          name="sport"
          list="sports-suggestions"
          autoComplete="off"
          placeholder="Spécialité ou nom d'un coach"
          className={input}
        />
        <datalist id="sports-suggestions">
          {SPORTS.map((sport) => (
            <option key={sport.slug} value={sport.label} />
          ))}
        </datalist>
      </label>
      <label className={cn(field, "basis-[220px] sm:border-l sm:border-line")}>
        <span className="text-[13px] text-muted">Où ?</span>
        <input name="lieu" list="places-suggestions" autoComplete="off" placeholder="Quartier, adresse" className={input} />
        <datalist id="places-suggestions">
          {PLACES.map((place) => (
            <option key={place} value={place} />
          ))}
        </datalist>
      </label>
      <button
        type="submit"
        className="min-h-[56px] w-full shrink-0 rounded-[8px] bg-ink px-8 text-[15px] font-semibold text-white transition-colors hover:bg-[#2b2a28] sm:w-auto"
      >
        Rechercher
      </button>
    </form>
  );
}
