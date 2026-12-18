import { Search } from "lucide-react";
import { SPORTS } from "@/lib/content/sports";
import { inputClass } from "@/components/ui/field";
import { buttonClass } from "@/components/ui/button";
import { cn } from "@/lib/cn";

/** Plain GET form: works without JavaScript and keeps search URLs shareable. */
export function SearchForm({
  defaultSport,
  defaultPlace,
  className,
}: {
  defaultSport?: string;
  defaultPlace?: string;
  className?: string;
}) {
  return (
    <form
      action="/coachs"
      role="search"
      className={cn(
        "grid gap-2 rounded-2xl border border-line bg-white p-2 shadow-lg shadow-brand-900/5 sm:grid-cols-[1fr_1fr_auto]",
        className,
      )}
    >
      <label className="sr-only" htmlFor="sport">
        Sport
      </label>
      <select
        id="sport"
        name="sport"
        defaultValue={defaultSport ?? ""}
        className={cn(inputClass, "border-transparent")}
      >
        <option value="">Tous les sports</option>
        {SPORTS.map((sport) => (
          <option key={sport.slug} value={sport.slug}>
            {sport.label}
          </option>
        ))}
      </select>
      <label className="sr-only" htmlFor="lieu">
        Quartier ou code postal
      </label>
      <input
        id="lieu"
        name="lieu"
        defaultValue={defaultPlace}
        placeholder="Quartier ou code postal"
        className={cn(inputClass, "border-transparent")}
      />
      <button type="submit" className={buttonClass("primary", "lg", "h-11")}>
        <Search className="size-4" aria-hidden />
        Rechercher
      </button>
    </form>
  );
}
