import { SPORTS } from "@/lib/content/sports";

export function SportsMarquee() {
  const items = [...SPORTS, ...SPORTS];
  return (
    <div className="relative overflow-hidden py-6" aria-hidden>
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {items.map((sport, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-4xl font-bold text-ink/90 sm:text-5xl">
            {sport.label}
            <span className="inline-block size-3 rotate-45 rounded-[3px] bg-lime ring-2 ring-ink" />
          </span>
        ))}
      </div>
    </div>
  );
}
