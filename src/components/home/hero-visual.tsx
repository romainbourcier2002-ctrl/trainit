import { BadgeCheck, CalendarDays, Check, KeyRound, MapPin } from "lucide-react";

/** Illustrative product shot built in HTML/CSS (no photos needed). */
export function HeroVisual() {
  return (
    <div aria-hidden className="relative mx-auto h-[480px] w-full max-w-[460px]">
      {/* Glow */}
      <div className="absolute top-10 left-1/2 size-80 -translate-x-1/2 rounded-full bg-lime/25 blur-[90px]" />

      {/* Coach card */}
      <div className="absolute top-0 left-0 w-[86%] -rotate-3 animate-float rounded-4xl bg-card p-5 text-ink shadow-2xl shadow-black/40">
        <div className="flex items-center gap-4">
          <div className="relative grid size-16 place-items-center rounded-3xl bg-[conic-gradient(from_200deg,#d4ff3f,#8fb8ff,#ff6b4a,#d4ff3f)] font-display text-xl font-extrabold">
            <span className="grid size-14 place-items-center rounded-[1.35rem] bg-ink text-lime">CL</span>
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 font-display text-lg font-bold">
              Camille
              <BadgeCheck className="size-5 fill-lime text-ink" />
            </div>
            <div className="text-sm text-muted">BPJEPS Activités de la forme</div>
            <div className="mt-1 flex items-center gap-1 text-xs text-muted">
              <MapPin className="size-3" /> Chartrons · à domicile
            </div>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {["Musculation", "Remise en forme", "Mobilité"].map((tag) => (
            <span key={tag} className="rounded-full bg-paper px-3 py-1 text-xs font-medium">
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-4 flex items-end justify-between border-t border-line pt-4">
          <div>
            <div className="text-xs text-muted">Séance d&apos;1 h</div>
            <div className="font-display text-2xl font-extrabold">45 €</div>
          </div>
          <span className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white">Réserver</span>
        </div>
      </div>

      {/* Slots card */}
      <div className="absolute top-[56%] right-0 sm:top-[47%] w-[72%] rotate-2 animate-float rounded-4xl bg-ink-2 p-5 text-white shadow-2xl shadow-black/50 ring-1 ring-white/10 [animation-delay:-2s]">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <CalendarDays className="size-4 text-lime" /> Jeudi 16 janvier
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center text-sm">
          {["7:00", "12:30", "18:00", "19:00", "20:00", "21:00"].map((slot) => (
            <span
              key={slot}
              className={
                slot === "18:00"
                  ? "rounded-xl bg-lime py-2 font-semibold text-ink"
                  : slot === "19:00"
                    ? "rounded-xl py-2 text-white/30 line-through"
                    : "rounded-xl bg-white/[0.07] py-2"
              }
            >
              {slot}
            </span>
          ))}
        </div>
      </div>

      {/* PIN toast */}
      <div className="absolute bottom-2 left-4 flex -rotate-2 animate-float items-center gap-3 rounded-3xl bg-lime px-4 py-3 text-ink shadow-xl shadow-black/40 [animation-delay:-4s]">
        <span className="grid size-10 place-items-center rounded-2xl bg-ink text-lime">
          <KeyRound className="size-5" />
        </span>
        <div>
          <div className="text-xs font-semibold">Code de séance</div>
          <div className="font-mono text-lg font-bold tracking-[0.3em]">482 913</div>
        </div>
        <span className="ml-2 grid size-7 place-items-center rounded-full bg-ink text-lime">
          <Check className="size-4" />
        </span>
      </div>
    </div>
  );
}
