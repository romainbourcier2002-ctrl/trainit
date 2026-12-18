import { ArrowRight, MapPin, Search } from "lucide-react";
import { SPORTS } from "@/lib/content/sports";
import { cn } from "@/lib/cn";

/** Plain GET form: works without JavaScript and keeps search URLs shareable. */
export function SearchForm({
  defaultSport,
  defaultPlace,
  tone = "light",
  className,
}: {
  defaultSport?: string;
  defaultPlace?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  const fieldClass = cn(
    "h-12 w-full appearance-none bg-transparent pr-4 pl-11 text-[15px] focus:outline-none",
    dark ? "text-white placeholder:text-white/50" : "text-ink placeholder:text-muted",
  );

  return (
    <form
      action="/coachs"
      role="search"
      className={cn(
        "grid gap-1 rounded-[1.75rem] p-1.5 sm:grid-cols-[1fr_1fr_auto] sm:rounded-full",
        dark
          ? "bg-white/[0.07] ring-1 ring-white/15 backdrop-blur-md"
          : "bg-card shadow-[0_12px_40px_-16px_rgb(0_0_0/0.2)] ring-1 ring-line",
        className,
      )}
    >
      <div className="relative">
        <Search
          aria-hidden
          className={cn("absolute top-1/2 left-4 size-4 -translate-y-1/2", dark ? "text-lime" : "text-muted")}
        />
        <label className="sr-only" htmlFor="sport">
          Sport
        </label>
        <select id="sport" name="sport" defaultValue={defaultSport ?? ""} className={cn(fieldClass, "cursor-pointer")}>
          <option value="" className="text-ink">
            Quel sport ?
          </option>
          {SPORTS.map((sport) => (
            <option key={sport.slug} value={sport.slug} className="text-ink">
              {sport.label}
            </option>
          ))}
        </select>
      </div>
      <div className={cn("relative sm:border-l", dark ? "border-white/15" : "border-line")}>
        <MapPin
          aria-hidden
          className={cn("absolute top-1/2 left-4 size-4 -translate-y-1/2", dark ? "text-lime" : "text-muted")}
        />
        <label className="sr-only" htmlFor="lieu">
          Quartier ou code postal
        </label>
        <input
          id="lieu"
          name="lieu"
          defaultValue={defaultPlace}
          placeholder="Quartier ou code postal"
          className={fieldClass}
        />
      </div>
      <button
        type="submit"
        className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-lime px-6 font-semibold text-ink transition hover:bg-white"
      >
        Rechercher
        <ArrowRight className="size-4" aria-hidden />
      </button>
    </form>
  );
}
