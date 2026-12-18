import { ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { PLANS } from "@/lib/pricing";

export function PricingTable() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {PLANS.map((plan) => {
        const featured = plan.highlighted;
        return (
          <article
            key={plan.id}
            className={cn(
              "relative flex flex-col rounded-5xl p-8 transition hover:-translate-y-1",
              featured ? "grain bg-ink text-white shadow-2xl shadow-black/20" : "bg-card ring-1 ring-line",
            )}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold">{plan.name}</h2>
              {featured ? (
                <span className="rounded-full bg-lime px-3 py-1 text-xs font-bold text-ink">Le plus choisi</span>
              ) : null}
            </div>
            <p className={cn("mt-2 text-sm", featured ? "text-white/60" : "text-muted")}>{plan.tagline}</p>
            <p className="mt-8 flex items-end gap-1">
              <span className="font-display text-7xl leading-none font-extrabold">{plan.priceEuros}</span>
              <span className={cn("pb-2 text-sm", featured ? "text-white/60" : "text-muted")}>€ / mois</span>
            </p>
            <ul className="mt-8 flex-1 space-y-3 text-[15px]">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-3">
                  <span
                    className={cn(
                      "grid size-5 shrink-0 place-items-center rounded-full",
                      featured ? "bg-lime text-ink" : "bg-ink text-lime",
                    )}
                  >
                    <Check className="size-3" strokeWidth={3} aria-hidden />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
            <ButtonLink
              href={`/inscription?role=coach&offre=${plan.id}`}
              variant={featured ? "lime" : "primary"}
              size="lg"
              className="mt-10"
            >
              Choisir {plan.name} <ArrowRight className="size-4" />
            </ButtonLink>
          </article>
        );
      })}
    </div>
  );
}
