import { SPORTS } from "@/lib/content/sports";
import { cn } from "@/lib/cn";

/** Planity-style search: "Quel sport ?" / "Où ?". Plain GET form, works without JS. */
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
        "grid overflow-hidden rounded-[10px] border border-line-strong bg-white sm:grid-cols-[1fr_1fr_auto]",
        className,
      )}
    >
      <label className="flex min-h-[72px] flex-col justify-center gap-1 border-b border-line px-5 py-3 sm:border-r sm:border-b-0">
        <span className="text-xs font-semibold text-muted">Quel sport ?</span>
        <select
          name="sport"
          defaultValue={defaultSport ?? ""}
          className="-ml-1 cursor-pointer appearance-none bg-transparent text-base text-ink focus:outline-none"
        >
          <option value="">Tous les sports</option>
          {SPORTS.map((sport) => (
            <option key={sport.slug} value={sport.slug}>
              {sport.label}
            </option>
          ))}
        </select>
      </label>
      <label className="flex min-h-[72px] flex-col justify-center gap-1 px-5 py-3">
        <span className="text-xs font-semibold text-muted">Où ?</span>
        <input
          name="lieu"
          defaultValue={defaultPlace}
          placeholder="Quartier, code postal…"
          className="bg-transparent text-base text-ink placeholder:text-muted focus:outline-none"
        />
      </label>
      <div className="p-2">
        <button
          type="submit"
          className="h-full min-h-12 w-full rounded-[8px] bg-ink px-7 text-[15px] font-semibold text-white transition-colors hover:bg-[#2a2a2a]"
        >
          Rechercher
        </button>
      </div>
    </form>
  );
}
