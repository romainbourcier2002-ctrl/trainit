import Link from "next/link";
import { cn } from "@/lib/cn";
import type { CoachSummary } from "@/lib/data/types";
import { formatEuros } from "@/lib/pricing";

/**
 * Where each area sits on the drawing, in percent of the panel. Coaches who
 * come to your home only give their area, never an address, so pins mark an
 * area, not a street.
 */
const AREA_POSITIONS: Record<string, [number, number]> = {
  Bacalan: [52, 9],
  Chartrons: [56, 22],
  "Le Bouscat": [26, 16],
  Caudéran: [16, 34],
  "Saint-Seurin": [36, 37],
  "Saint-Pierre": [57, 44],
  Bastide: [86, 44],
  "Saint-Michel": [60, 58],
  Mérignac: [6, 55],
  Nansouty: [44, 70],
  Talence: [34, 84],
  Pessac: [10, 84],
  Bègles: [62, 88],
  Bordeaux: [48, 50],
};

/**
 * Drawn map of Bordeaux with a price pin per coach, as on Planity's results.
 * TODO(map): replace with a real tile map (Mapbox or MapLibre) once the
 * coaches' areas are geocoded.
 */
export function ResultsMap({ coaches }: { coaches: CoachSummary[] }) {
  const used = new Map<string, number>();
  const pins = coaches.flatMap((coach) => {
    const area = coach.neighborhood && AREA_POSITIONS[coach.neighborhood] ? coach.neighborhood : coach.city;
    const position = AREA_POSITIONS[area];
    if (!position || coach.startingPriceCents === null) return [];
    const rank = used.get(area) ?? 0;
    used.set(area, rank + 1);
    return [{ coach, left: position[0] + rank * 7, top: position[1] + rank * 4 }];
  });

  return (
    <div className="relative h-full overflow-hidden bg-map">
      <svg aria-hidden viewBox="0 0 600 1100" preserveAspectRatio="none" className="absolute inset-0 size-full">
        <path
          d="M420 0 C 380 160, 470 260, 400 420 S 300 640, 380 800 S 470 980, 430 1100 L 520 1100 C 560 980, 470 820, 470 760 S 520 520, 500 420 S 470 140, 500 0 Z"
          fill="#CFDDE0"
        />
        <g stroke="#F8F6F2" strokeWidth="10" fill="none">
          <path d="M0 300 L 600 260" />
          <path d="M0 620 L 380 600" />
          <path d="M120 0 L 160 1100" />
          <path d="M260 0 L 300 1100" />
          <path d="M0 900 L 600 960" />
        </g>
        <g stroke="#F8F6F2" strokeWidth="4" fill="none">
          <path d="M0 160 L 400 120" />
          <path d="M0 460 L 360 440" />
          <path d="M0 760 L 380 740" />
          <path d="M60 0 L 90 1100" />
          <path d="M200 0 L 230 1100" />
          <path d="M340 0 L 330 1100" />
        </g>
        <rect x="40" y="520" width="90" height="70" rx="8" fill="#D7E3D2" />
      </svg>
      <p className="absolute top-5 left-1/2 -translate-x-1/2 rounded-full border border-line-strong bg-white px-4 py-2 text-sm font-semibold whitespace-nowrap shadow-[0_2px_8px_rgb(0_0_0/0.1)]">
        {pins.length} coach{pins.length > 1 ? "s" : ""} sur la carte
      </p>
      {pins.map(({ coach, left, top }, index) => (
        <Link
          key={coach.id}
          href={`/coachs/${coach.slug}`}
          aria-label={`${coach.name}, dès ${formatEuros(coach.startingPriceCents!)}`}
          title={coach.name}
          className={cn(
            "absolute -translate-x-1/2 rounded-full border px-[11px] py-[5px] text-[13px] font-semibold shadow-[0_2px_6px_rgb(0_0_0/0.12)] transition-colors",
            index === 0
              ? "border-ink bg-ink text-white"
              : "border-[#cfc9bf] bg-white text-ink hover:border-ink hover:bg-ink hover:text-white",
          )}
          style={{ left: `${Math.min(left, 92)}%`, top: `${Math.min(top, 94)}%` }}
        >
          {formatEuros(coach.startingPriceCents!)}
        </Link>
      ))}
    </div>
  );
}
